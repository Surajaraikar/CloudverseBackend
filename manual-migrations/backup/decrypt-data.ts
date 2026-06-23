// seed for users
import { PrismaClient } from '@prisma/client'
import { CipherData } from '../../src/common/types/cipher-credentials'
import AwsKmsUtils from '../../src/utils/aws.kms.utils'

const prisma = new PrismaClient()
async function main() {
  console.log('This script is not available now')
  // Integration
  // console.log("decrypting data for 'Integration'...")
  // const nodes = await prisma.integration.findMany({
  //   select: {
  //     id: true,
  //     variant: true,
  //     name: true,
  //   },
  // })
  // let integrationdecryptedCount = 0
  // for (const node of nodes) {
  //   const { id, variant, name } = node
  //   console.log(`decrypting data for ${name} with id ${id}...`)
  //   await prisma.integration
  //     .update({
  //       where: { id },
  //       data: {
  //         variant: await AwsKmsUtils.decryptKey(variant as CipherData),
  //       },
  //     })
  //     .then(() => {
  //       integrationdecryptedCount++
  //     })
  //     .catch((e) => {
  //       console.log('Error decrypting >>>', e)
  //     })
  //   console.log(
  //     `decrypted ${integrationdecryptedCount}/${nodes.length} integrations`,
  //   )
  // }
  // console.log('==============================================')

  // // Resource
  // console.log("decrypting data for 'Resource'...")
  // const resrouces = await prisma.resourceData.findMany({
  //   select: {
  //     id: true,
  //     variant: true,
  //     name: true,
  //   },
  // })
  // let recoursedecryptedCount = 0
  // for (const resrouce of resrouces) {
  //   const { id, variant, name } = resrouce
  //   console.log(`decrypting data for ${name} with id ${id}...`)
  //   await prisma.resourceData
  //     .update({
  //       where: { id },
  //       data: {
  //         variant: await AwsKmsUtils.decryptKey(variant as CipherData),
  //       },
  //     })
  //     .then(() => {
  //       recoursedecryptedCount++
  //     })
  //     .catch((e) => {
  //       console.log('Error decrypting >>>', e)
  //     })
  //   console.log(
  //     `decrypted ${recoursedecryptedCount}/${resrouces.length} resources`,
  //   )
  // }
}

main()
  .catch(async (e) => {
    console.log('Error seeding >>>', e)
    await prisma.$disconnect()
    process.exit(1)
  })
  .finally(async () => {
    console.log('Data decrypted successfully')
    await prisma.$disconnect()
  })
