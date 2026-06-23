// seed for users
import { PrismaClient } from '@prisma/client'
import AwsKmsUtils from '../../src/utils/aws.kms.utils'

const prisma = new PrismaClient()
async function main() {
  console.log(
    'This script is one time use only, please make sure you have backup of your data before running this script.',
  )

  // Integration
  console.log("Encrypting data for 'Integration'...")
  const nodes = await prisma.integration.findMany({
    select: {
      id: true,
      variant: true,
      name: true,
    },
  })
  let integrationEncryptedCount = 0
  for (const node of nodes) {
    const { id, variant, name } = node
    console.log(`Encrypting data for ${name} with id ${id}...`)
    await prisma.integration
      .update({
        where: { id },
        data: {
          variant: await AwsKmsUtils.encryptKey(variant),
        },
      })
      .then(() => {
        integrationEncryptedCount++
      })
    console.log(
      `Encrypted ${integrationEncryptedCount}/${nodes.length} integrations`,
    )
  }
  console.log('==============================================')

  // Resource
  console.log("Encrypting data for 'Resource'...")
  const resrouces = await prisma.resourceData.findMany({
    select: {
      id: true,
      variant: true,
      name: true,
    },
  })
  let recourseEncryptedCount = 0
  for (const resrouce of resrouces) {
    const { id, variant, name } = resrouce
    console.log(`Encrypting data for ${name} with id ${id}...`)
    await prisma.resourceData
      .update({
        where: { id },
        data: {
          variant: await AwsKmsUtils.encryptKey(variant),
        },
      })
      .then(() => {
        recourseEncryptedCount++
      })
    console.log(
      `Encrypted ${recourseEncryptedCount}/${resrouces.length} resources`,
    )
  }
}

main()
  .catch(async (e) => {
    console.log('Error seeding >>>', e)
    await prisma.$disconnect()
    process.exit(1)
  })
  .finally(async () => {
    console.log('Data encrypted successfully')
    await prisma.$disconnect()
  })
