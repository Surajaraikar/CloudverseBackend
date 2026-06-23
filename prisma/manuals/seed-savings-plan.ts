import { Logger } from '@nestjs/common'
import { Prisma, PrismaClient } from '@prisma/client'
import { fakerEN_US as faker } from '@faker-js/faker'
import moment from 'moment'

const prisma = new PrismaClient()
const SEED_SAVINGS_PLAN_ARN = 'SEED_SAVINGS_PLAN_ARN'

function randomFloat(min = 0, max = 9 * 10 ** 9) {
  return faker.number.float({ min, max, precision: 0.0001 })
}

function generateRandomSavingsPlan(
  integrationId: number,
): Prisma.SavingsPlanCreateManyInput {
  const SAVINGS_PLAN_TYPES = ['Compute', 'EC2Instance', 'SageMaker']
  const INSTANCE_FAMILIES = [
    't2.nano',
    't2.micro',
    't2.small',
    't2.medium',
    't2.large',
    't2.xlarge',
    't2.2xlarge',
    't3.nano',
    't3.micro',
    't3.small',
    't3.medium',
    't3.large',
    't3.xlarge',
    't3.2xlarge',
  ]
  const start = faker.date.between({
    from: moment.utc().startOf('year').toDate(),
    to: moment.utc().toDate(),
  })

  const end = faker.date.between({
    from: moment.utc().startOf('year').add(1, 'year').toDate(),
    to: moment.utc().startOf('year').add(5, 'year').toDate(),
  })

  const type =
    SAVINGS_PLAN_TYPES[
      faker.number.int({
        min: 0,
        max: SAVINGS_PLAN_TYPES.length - 1,
      })
    ]

  const upfrontPaymentAmount = randomFloat(0, 500)

  const recurringPaymentAmount = randomFloat(0, 500)

  const commitment = randomFloat(0.5, 10)

  const instanceFamily =
    INSTANCE_FAMILIES[
      faker.number.int({ min: 0, max: INSTANCE_FAMILIES.length - 1 })
    ]

  const savingPlan: Prisma.SavingsPlanCreateManyInput = {
    arn: SEED_SAVINGS_PLAN_ARN,
    offeringId: faker.string.hexadecimal({ length: 10 }),
    identity: faker.string.uuid(),
    description: faker.lorem.sentence(),
    start,
    end,
    state: 'ACTIVE',
    type,
    paymentOption: 'PARTIAL_UPFRONT',
    productTypes: [],
    currencyUnit: 'USD',
    upfrontPaymentAmount,
    commitment,
    recurringPaymentAmount,
    termDurationInSeconds: randomFloat(0, 5000),
    region: faker.location.country(),
    instanceFamily,
    isDeleted: Math.random() < 0.5,
    integrationId,
  }

  return savingPlan
}

function generateRandomSavingsPlanUtilizations(
  savingsPlanId: number,
): Prisma.SavingsPlanUtilizationDailyCreateManyInput[] {
  const from = moment.utc().startOf('month').subtract(1, 'month').toDate()
  const to = moment.utc().startOf('day').toDate()
  let now: Date = from

  const utilizations = []

  while (now < to) {
    const netSavings = randomFloat(0, 50)
    const onDemandCostEquivalent = netSavings + randomFloat(0, 30)
    const totalCommitment = randomFloat(2, 10)
    const usedCommitment = randomFloat(0, 15)

    const unusedCommitment =
      totalCommitment > usedCommitment ? totalCommitment - usedCommitment : 0

    const percentage =
      usedCommitment < totalCommitment
        ? (usedCommitment / totalCommitment) * 100
        : 100

    const utilization: Prisma.SavingsPlanUtilizationDailyCreateManyInput = {
      date: now,
      savingsPlanId,
      netSavings,
      onDemandCostEquivalent,
      totalCommitment,
      usedCommitment,
      unusedCommitment,
      percentage,
    }

    utilizations.push(utilization)
    now = moment(now).add(1, 'day').toDate()
  }

  return utilizations
}

async function seedSavingsPlan() {
  Logger.log(`Seeding Savings Plan`)
  const existingDummySavingsPlanIds = (
    await prisma.savingsPlan.findMany({
      where: {
        arn: SEED_SAVINGS_PLAN_ARN,
      },
      select: { id: true },
    })
  ).map((savingPlan) => savingPlan.id)

  Logger.log(`Found ${existingDummySavingsPlanIds.length} Savings Plan`)

  Logger.log(`Removing exsting dummy savings plan utilizations`)

  const deletedSavingsPlanUtilizations =
    await prisma.savingsPlanUtilizationDaily.deleteMany({
      where: {
        savingsPlanId: { in: existingDummySavingsPlanIds },
      },
    })

  Logger.log(
    `Removed ${deletedSavingsPlanUtilizations.count} savings plan utilizations`,
  )

  Logger.log(`Removing exsting dummy savings plans`)
  const deletedSavingsPlans = await prisma.savingsPlan.deleteMany({
    where: {
      id: { in: existingDummySavingsPlanIds },
    },
  })

  Logger.log(`Removed ${deletedSavingsPlans.count} savings plans`)

  Logger.log(`Fetching active integrations`)

  const integrations = await prisma.integration.findMany({
    where: {
      isDeleted: false,
      status: 'ACTIVE',
      provider: 'AWS',
    },
    select: {
      id: true,
    },
  })

  Logger.log(`Fetched ${integrations.length} active integrations`)

  const savingPlans: Prisma.SavingsPlanCreateManyInput[] = []

  integrations.forEach(({ id }) => {
    const savingPlanCount = faker.number.int({ min: 0, max: 20 })

    for (let i = 0; i < savingPlanCount; i++) {
      savingPlans.push(generateRandomSavingsPlan(id))
    }
  })

  Logger.log(
    `Seeding ${savingPlans.length} savings plan for active integrations`,
  )

  await prisma.savingsPlan.createMany({
    data: savingPlans,
  })

  Logger.log(
    `Seeded ${savingPlans.length} savings plan for active integrations`,
  )

  const createdSavingPlans = await prisma.savingsPlan.findMany({
    where: {
      arn: SEED_SAVINGS_PLAN_ARN,
    },
    select: { id: true },
  })

  const savingPlanUltilizations: Prisma.SavingsPlanUtilizationDailyCreateManyInput[] =
    []

  createdSavingPlans.forEach((savingPlan) => {
    const utilizations = generateRandomSavingsPlanUtilizations(savingPlan.id)
    savingPlanUltilizations.push(...utilizations)
  })

  Logger.log(
    `Seeding ${savingPlanUltilizations.length} savings plan ultilizations for active savings plan`,
  )

  await prisma.savingsPlanUtilizationDaily.createMany({
    data: savingPlanUltilizations,
  })

  Logger.log(
    `Seeded ${savingPlanUltilizations.length} savings plan utilizations for active saving plans`,
  )
}

seedSavingsPlan()
  .catch(() => {
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
