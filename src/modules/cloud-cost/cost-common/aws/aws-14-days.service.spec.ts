/*
run this test with:
npm run test -- src/modules/cloud-cost/cost-common/aws/aws-14-days.service.spec.ts --slient=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { SecurityService } from '@modules/security/security.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { AwsCostDaily14DaysApiService } from '@modules/cloud-cost/cost-common/aws/aws-14-days.service'
import * as console from 'console'
import { GetCostDto } from '@modules/cloud-cost/cost-common/aws/dto/get-cost.dto'
import { Dimension, GroupDefinitionType } from '@aws-sdk/client-cost-explorer'

describe('AWS 14 days Services', () => {
  // Integration type
  let account
  let awsCostDaily14DaysApiService: AwsCostDaily14DaysApiService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [RedisCacheModule],
      providers: [
        {
          provide: SecurityService,
          useValue: {
            decrypt: jest.fn().mockImplementation((data) => data),
          },
        },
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

    awsCostDaily14DaysApiService = new AwsCostDaily14DaysApiService(
      securityService,
    )
  })

  describe('updateResourceWithSavingsPlanAndReservedInstance', () => {
    it('should return an array of strings', async () => {
      const result = []

      const dto = new GetCostDto(
        'DAILY',
        [],
        '2023-11-20',
        '2023-11-23',
        undefined,
        [{ Key: Dimension.RESOURCE_ID, Type: GroupDefinitionType.DIMENSION }],
        undefined,
      )
      const awsCostDaily14DaysApi =
        await awsCostDaily14DaysApiService.updateResourceWithSavingsPlanAndReservedInstance(
          account,
          result,
          dto,
        )
      console.dir(awsCostDaily14DaysApi, { depth: null })
      expect(awsCostDaily14DaysApi).toBeInstanceOf(Array)
    })
  })
})
