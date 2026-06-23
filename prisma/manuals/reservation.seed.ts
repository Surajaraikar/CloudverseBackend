import { PrismaClient, Prisma } from '@prisma/client'
import moment from 'moment'
import { faker } from '@faker-js/faker'

const prisma = new PrismaClient()
const random = (mn: number, mx: number) => Math.floor(Math.random() * mx) + mn

const MAX_LENGTH = 5
const PREFIX_TEST = '<<DATA_TEST>>'
const instanceTypes = [
  'a1.medium',
  'a1.large',
  'a1.xlarge',
  'a1.2xlarge',
  'a1.micro',
]
const platforms = [
  'Linux/UNIX',
  'Linux/UNIX (Amazon VPC)',
  'Windows',
  'Windows (Amazon VPC)',
]
const tenancies = ['Default', 'Dedicated', 'Host', 'Shared']
const offeringTypes = ['Standard', 'Convertible']
const paymentTypes = [
  'Heavy Utilization',
  'Medium Utilization',
  'Light Utilization',
  'No Upfront',
  'Partial Upfront',
  'All Upfront',
]
const regions = [
  'us-east-1',
  'us-east-2',
  'us-west-1',
  'us-west-2',
  'ap-south-1',
  'ap-northeast-3',
  'ap-northeast-2',
  'ap-southeast-1',
  'ap-southeast-2',
  'ap-northeast-1',
  'ca-central-1',
  'eu-central-1',
  'eu-west-1',
  'eu-west-2',
  'eu-west-3',
  'eu-north-1',
  'sa-east-1',
]

const initReservations = (
  integrationId: number,
): Prisma.ReservationCreateManyInput[] =>
  Array.from({ length: MAX_LENGTH }, () => ({
    reservationId: faker.string.uuid(),
    subscriptionId: faker.string.numeric({ length: 11 }),
    accountId: faker.string.numeric({ length: 12 }),
    accountName: `${faker.lorem.sentence({
      min: 5,
      max: 9,
    })} ${PREFIX_TEST}`,
    serviceName: faker.finance.accountName(),
    upfrontFee: faker.number.float({ max: 9999, min: 1 }),
    startDate: moment.utc('2023-02-10T06:03:28.000Z').toDate(),
    endDate: moment.utc('2024-02-10T06:03:27.000Z').toDate(),
    numberOfInstances: faker.number.int({ min: 1, max: 10 }),
    integrationId: integrationId,
    region: regions[random(0, regions.length)],
    platform: platforms[random(0, platforms.length)],
    tenancy: tenancies[random(0, tenancies.length)],
    paymentType: paymentTypes[random(0, paymentTypes.length)],
    offeringType: offeringTypes[random(0, offeringTypes.length)],
    instanceType: instanceTypes[random(0, instanceTypes.length)],
  }))

const startOfDay = moment.utc('2023-02-11T06:03:28.000Z').startOf('day')

const reservationStatus = ['Active', 'Expired']

const initReservationsUtilizationDaily = (
  reservationId: number,
  date: Date,
): Prisma.ReservationsUtilizationDailyCreateManyInput => ({
  date: date,
  usedHours: faker.number.int({ min: 0, max: 100 }),
  unusedHours: faker.number.int({ min: 0, max: 100 }),
  purchasedHours: faker.number.int({ min: 0, max: 100 }),
  costForUnusedHours: faker.number.int({ min: 0, max: 100 }),
  potentialSavings: faker.number.float({ min: 0, max: 100 }),
  percentage: faker.number.int({ min: 0, max: 100 }),
  netSavings: faker.number.float({ min: 0, max: 100 }),
  status: reservationStatus[random(0, reservationStatus.length)],
  reservationId,
  amortizedRecurringFee: faker.number.float({ min: 0, max: 100 }),
  amortizedUpfrontFee: faker.number.float({ min: 0, max: 100 }),
  onDemandCostOfRIHoursUsed: faker.number.float({ min: 0, max: 100 }),
})

//  function to update the totalAmortizedFee = amortizedRecurringFee + amortizedUpfrontFee
async function updateTotalAmortizedFee() {
  try {
    const recordsToUpdate = await prisma.reservationsUtilizationDaily.findMany({
      where: {}, // You can specify your conditions here
    })

    for (const record of recordsToUpdate) {
      const updatedTotalAmortizedFee =
        (record.amortizedUpfrontFee || 0) + (record.amortizedRecurringFee || 0)

      await prisma.reservationsUtilizationDaily.update({
        where: { id: record.id },
        data: {
          totalAmortizedFee: updatedTotalAmortizedFee,
        },
      })
    }

    console.log(`Updated ${recordsToUpdate.length} records`)
  } catch (error) {
    console.error('Error updating records:', error)
  } finally {
    await prisma.$disconnect()
  }
}

async function initMockData() {
  const integrationList = await prisma.integration.findMany({
    select: { id: true },
    where: {
      provider: 'AWS',
      isDeleted: false,
    },
  })

  const reservationInputs = []

  for (let i = 0; i < integrationList.length; i++) {
    const integration = integrationList[i]

    reservationInputs.push(...initReservations(integration.id))
  }

  await prisma.reservation.createMany({
    data: reservationInputs,
    skipDuplicates: true,
  })

  console.info('[✔] Reservation created --> done')

  const reservations = await prisma.reservation.findMany({
    select: { id: true },
    where: {
      accountName: { contains: PREFIX_TEST },
    },
  })

  const reservationUtilizations = []

  for (const reservation of reservations) {
    // loop from the startOfDay to the current day using moment
    for (
      let date = startOfDay.clone();
      date.isSameOrBefore(moment.utc());
      date.add(1, 'days')
    ) {
      reservationUtilizations.push(
        initReservationsUtilizationDaily(reservation.id, date.toDate()),
      )
    }
  }

  await prisma.reservationsUtilizationDaily.createMany({
    data: reservationUtilizations,
    skipDuplicates: true,
  })

  console.info('[✔] Reservations utilization daily created --> done')
}

async function deleteMockData() {
  const reservations = await prisma.reservation.findMany({
    select: { id: true },
    where: {
      accountName: { contains: PREFIX_TEST },
    },
  })
  const reservationIds = reservations.map((item) => item.id)

  await prisma.reservationsUtilizationDaily.deleteMany({
    where: { reservationId: { in: reservationIds } },
  })
  console.info('[✔] Reservation utilization daily deleted --> done')

  await prisma.reservation.deleteMany({
    where: { id: { in: reservationIds } },
  })
  console.info('[✔] Reservation deleted --> done')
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

  /**
   * update totalAmortizedFee data to TEST
   * Notice(*): If we delete the mock data then we comment a below comment
   */
  await updateTotalAmortizedFee()
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
