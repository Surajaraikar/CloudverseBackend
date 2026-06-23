// seed for users

import {
  DescribeInstanceTypesCommand,
  DescribeRegionsCommand,
  EC2Client,
} from '@aws-sdk/client-ec2'
import { MachineTypesClient, RegionsClient } from '@google-cloud/compute'
import { PrismaClient } from '@prisma/client'
import AwsKmsUtils from '../../src/utils/aws.kms.utils'
const prisma = new PrismaClient()
const types = {}
async function main() {
  console.log('start....')
  // await getAWS()
  await getGCP()

  console.log('types', Object.values(types).length)
  console.log('end....')
}

main().catch(async (e) => {
  console.log('Error >>>', e)
})
async function getAWS() {
  const client = new EC2Client({
    region: 'ap-southeast-1',
    // credentials: decryptedCredentials,
  })
  const cmd = new DescribeRegionsCommand({})
  const res = await client.send(cmd)
  const regions = res.Regions
  const instanceType = []
  for (const region of regions) {
    const client = new EC2Client({
      region: region.RegionName,
    })
    const cmd = new DescribeInstanceTypesCommand({})
    const res = await client.send(cmd)
    for (const item of res.InstanceTypes) {
      instanceType.push({
        ...item,
        region: region.RegionName,
      })
    }
  }

  for (const item of instanceType) {
    const key = `AWS==${item.InstanceType}==${item.region}`
    types[key] = {
      name: item.InstanceType,
      cpu: item.VCpuInfo.DefaultVCpus,
      memory: item.MemoryInfo.SizeInMiB / 1024,
      region: item.region,
    }
  }
}

async function getGCP() {
  const project = 'ts-engineering-337304'
  const regionClient = new RegionsClient()
  const results = await regionClient.list({
    project,
  })
  const machineTypeClient = new MachineTypesClient({
    project,
  })
  const res = await machineTypeClient.aggregatedListAsync({
    project,
  })
  for await (const [zone, instancesObject] of res) {
    const instances = instancesObject.machineTypes

    if (instances && instances.length > 0) {
      for (const instance of instances) {
        const key = `GCP==${instance.name}==${zone}`
        types[key] = {
          name: instance.name,
          cpu: instance.guestCpus,
          memory: instance.memoryMb / 1024,
          region: zone,
        }
      }
    }
  }
}
