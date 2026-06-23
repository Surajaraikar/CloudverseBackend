// seed for users
import { PrismaClient } from '@prisma/client'
import moment from 'moment'

const prisma = new PrismaClient()
async function main() {
  const now = moment().subtract(3, 'days').toDate()
  console.log(prisma)
  console.log('start deleting...')
  await prisma.resourceMetricsHourly.deleteMany({
    where: {
      OR: [
        {
          jobInfo: {
            integration: {
              isDeleted: true,
            },
          },
        },
        {
          datetime: {
            lt: now,
          },
        },
      ],
    },
  })
}

main()
  .catch(async (e) => {
    console.log('Error deleting >>>', e)
    await prisma.$disconnect()
    process.exit(1)
  })
  .finally(async () => {
    console.log('Data deleted successfully')
    await prisma.$disconnect()
  })
