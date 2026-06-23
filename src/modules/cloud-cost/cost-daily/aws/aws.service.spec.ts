/*
npm run test -- src/modules/cloud-cost/cost-daily/aws/aws.service.spec.ts --slient=false
*/

import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { Test, TestingModule } from '@nestjs/testing'
import { AwsCostDailyApiService } from './aws.service'
import * as console from 'console'
import { Dimension } from '@aws-sdk/client-cost-explorer'

describe('AWS Cost Daily', () => {
  let account: any
  let awsCostDailyApiService: AwsCostDailyApiService

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [RedisCacheModule],
      providers: [
        {
          provide: SecurityService,
          useValue: {
            decrypt: jest.fn().mockImplementation((data) => data),
          },
        },
        ClientAccountService,
        AwsCostDailyApiService,
      ],
    }).compile()

    account = {
      provider: 'AWS',
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      },
    }

    const securityService = module.get<SecurityService>(SecurityService)
    // const clientAccountService = new ClientAccountService(securityService)

    awsCostDailyApiService = new AwsCostDailyApiService(securityService)
  })

  // describe('getUsageTypeValues', () => {
  //   it('should return an array of strings', async () => {
  //     const result = await awsCostDailyApiService.getUsageTypeValues()
  //     console.log('>>> result: ', result)
  //     expect(result).toBeInstanceOf(Array)
  //   })
  // })
  //
  // describe('getUsageTypeValues', () => {
  //   it('should return an array of Data Transfer', async () => {
  //     const result = await awsCostDailyApiService.getUsageTypeValues(
  //       Dimension.USAGE_TYPE,
  //       'Data Transfer',
  //     )
  //     console.log('>>> result: ', result)
  //     expect(result).toBeInstanceOf(Array)
  //   })
  // })
  //
  // describe('getAwsCost', () => {
  //   it('should return an object', async () => {
  //     const result = await awsCostDailyApiService.getUsageTypeValues()
  //     const cost = await awsCostDailyApiService.getAPIRequestCost(
  //       account.credentials,
  //       result,
  //       // {
  //       //   start: '2023-01-01',
  //       //   end: '2023-12-31',
  //       // },
  //     )
  //     console.log('>>> cost: ', cost[0])
  //     expect(cost).toBeInstanceOf(Object)
  //   })
  // })
})
