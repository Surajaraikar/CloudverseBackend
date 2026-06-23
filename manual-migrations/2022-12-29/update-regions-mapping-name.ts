// seed for users
import { PrismaClient } from '@prisma/client'
import { regionMappings } from '../../src/common/constants/data-region-mapping-seed.constant'

const prisma = new PrismaClient()
async function main() {
  const dbRegions = await prisma.regionMapping.findMany()
  const newRegions = regionMappings
  if (!dbRegions) {
    throw new Error(
      'No regions found in Database. You might need to run data seed instead!',
    )
  }

  console.log('--------- Update regions mapping in progress ... ------------')

  return await Promise.allSettled(
    dbRegions.map((dbRegion) => {
      const toUpdateRegion = newRegions.find(
        (x) => x.Provider === dbRegion.provider && x.ID === dbRegion.regionId,
      )

      if (toUpdateRegion) {
        console.log(
          `▶ Update data for provider ${dbRegion.provider}, region ${dbRegion.regionId}`,
        )
        // update other fields
        return prisma.regionMapping
          .update({
            where: {
              UQ_RegionMapping_RegionId_Provider: {
                regionId: dbRegion.regionId,
                provider: dbRegion.provider,
              },
            },
            data: {
              name: toUpdateRegion.Region,
              country: toUpdateRegion.Country,
              city: toUpdateRegion.City,
            },
          })
          .then(() => {
            console.log(
              `✅ Updated data for provider ${dbRegion.provider}, region ${dbRegion.regionId}`,
            )
          })
          .catch((err) => {
            console.log(
              `❌ Failed to update for provider ${dbRegion.provider}, region ${dbRegion.regionId}`,
              err,
            )
          })
      }
    }),
  )
}

main()
  .then(async () => {
    console.log('Regions mapping was updated successfully')
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.log('Error seeding >>>', e)
    await prisma.$disconnect()
    process.exit(1)
  })
