/*
run this test with:
npm run test -- src/modules/cloud-cost/cost-common/aws/aws-by-tag.service.spec.ts --slient=false
*/

import { Test, TestingModule } from '@nestjs/testing'
import { SecurityService } from '@modules/security/security.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import * as console from 'console'
import { GetCostDto } from '@modules/cloud-cost/cost-common/aws/dto/get-cost.dto'
import { GroupDefinitionType } from '@aws-sdk/client-cost-explorer'
import { AwsCostDailyByTagApiService } from '@modules/cloud-cost/cost-common/aws/aws-by-tag.service'
import { CloudverseTagKeyEnum } from '@common/enums/cloudverse-tag-key.enum'

describe('AWS 14 days Services', () => {
  // Integration type
  let account
  let awsCostDailyByTagApiService: AwsCostDailyByTagApiService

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
    awsCostDailyByTagApiService = new AwsCostDailyByTagApiService(
      securityService,
    )
  })

  describe('updateResourceWithSavingsPlanAndReservedInstance', () => {
    it('should return an array of strings', async () => {
      const result = []

      const dto = new GetCostDto(
        'DAILY',
        [],
        '2023-11-28',
        '2023-11-30',
        undefined,
        [
          {
            Key: CloudverseTagKeyEnum.AWS,
            Type: GroupDefinitionType.TAG,
          },
        ],
        {
          Dimensions: {
            Key: 'LINKED_ACCOUNT',
            Values: ['507480834015'],
          },
        },
      )

      const data =
        await awsCostDailyByTagApiService.updateResourceWithSavingsPlanAndReservedInstance(
          account.credentials,
          result,
          dto,
        )
      console.dir(data, { depth: null })
      expect(data).toBeInstanceOf(Array)
    })
  })
})
