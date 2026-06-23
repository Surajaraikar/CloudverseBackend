import { PrismaClient, Prisma } from '@prisma/client'
import moment from 'moment'
import { faker } from '@faker-js/faker'

const prisma = new PrismaClient()

const startOfDay = moment.utc().subtract(7, 'day')

const initReservationsCoverage = (
  integrationId: number,
  date: Date,
): Prisma.ReservationsCoverageDailyCreateManyInput => ({
  date: date,
  integrationId: integrationId,
  reservedHours: faker.number.int({ min: 0, max: 100 }),
  onDemandHours: faker.number.int({ min: 0, max: 100 }),
  totalRunningHours: faker.number.int({ min: 0, max: 100 }),
  coverageHoursPercentage: faker.number.float({ min: 0, max: 100 }),
})
const initSavingsPlanCoverage = (
  integrationId: number,
  date: Date,
): Prisma.SavingsPlanCoverageDailyCreateManyInput => ({
  date: date,
  integrationId: integrationId,
  spendCoveredBySavingsPlan: faker.number.int({ min: 0, max: 100 }),
  onDemandCost: faker.number.int({ min: 0, max: 100 }),
  coveragePercentage: faker.number.int({ min: 0, max: 100 }),
  totalCost: faker.number.float({ min: 0, max: 100 }),
})

async function initMockData() {
  const integrationList = await prisma.integration.findMany({
    select: { id: true },
    where: {
      provider: 'AWS',
      isDeleted: false,
    },
  })

  const reservationsCoverageInput = []

  for (let i = 0; i < integrationList.length; i++) {
    const integration = integrationList[i]

    // create 7 days data
    for (let j = 0; j < 7; j++) {
      const date = startOfDay
        .clone()
        .subtract(j, 'day')
        .startOf('date')
        .toDate()
      reservationsCoverageInput.push(
        initReservationsCoverage(integration.id, date),
      )
    }
  }

  const savingsPlanCoverageInput = []

  for (let i = 0; i < integrationList.length; i++) {
    const integration = integrationList[i]
    // create 7 days data
    for (let j = 0; j < 7; j++) {
      const date = startOfDay
        .clone()
        .subtract(j, 'day')
        .startOf('date')
        .toDate()
      savingsPlanCoverageInput.push(
        initSavingsPlanCoverage(integration.id, date),
      )
    }

    await prisma.reservationsCoverageDaily.createMany({
      data: reservationsCoverageInput,
      skipDuplicates: true,
    })
    console.info('[✔] Reservations Coverage daily created --> done')

    await prisma.savingsPlanCoverageDaily.createMany({
      data: savingsPlanCoverageInput,
      skipDuplicates: true,
    })

    console.info('[✔] Savings Plan Coverage daily created --> done')
  }
}

async function deleteMockData() {
  const reservationsCoverage = await prisma.reservationsCoverageDaily.findMany({
    select: { id: true },
    where: {},
  })
  const savingsPlanCoverage = await prisma.savingsPlanCoverageDaily.findMany({
    select: { id: true },
    where: {},
  })
  const reservationCoverageIds = reservationsCoverage.map((item) => item.id)

  const savingsPlanCoverageIds = savingsPlanCoverage.map((item) => item.id)

  await prisma.reservationsCoverageDaily.deleteMany({
    where: { integrationId: { in: reservationCoverageIds } },
  })
  console.info('[✔] Reservation Coverage deleted --> done')

  await prisma.savingsPlanCoverageDaily.deleteMany({
    where: { id: { in: savingsPlanCoverageIds } },
  })
  console.info('[✔] Savings Plan Coverage deleted --> done')
}

async function main() {
  /**
   * Delete the mock data
   * Notice(*): If we init the mock data then we open comment a below comment
   */
  await deleteMockData()

  /**
   * Init mock data to TEST
   * Notice(*): If we delete the mock data then we comment a below comment
   */
  await initMockData()
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
