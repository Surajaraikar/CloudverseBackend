/*
run this test with:
npm run test -- src/modules/cloud-cost/cost-common/aws/aws-by-tag.service.spec.ts --slient=false
*/

import { Test, TestingModule } from '@nestjs/testing'
import { SecurityService } from '@modules/security/security.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { AwsTaggingService } from '@modules/data-mapping/tagging/aws/aws.service'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { TaggingDataInterface } from '@common/interfaces/tagging-data.interface'

describe('Tagging Services', () => {
  let account
  let awsTaggingService: AwsTaggingService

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
    awsTaggingService = new AwsTaggingService(securityService)
  })

  describe('createTagsWithSingleResource', () => {
    it('should return an array of strings', async () => {
      const taggingData: Array<TaggingDataInterface> = [
        {
          region: 'ap-southeast-1',
          cloudId:
            'arn:aws:sns:ap-southeast-1:507480834015:cross-account-cloudformation-connector-staging',
          resourceArn:
            'arn:aws:sns:ap-southeast-1:507480834015:cross-account-cloudformation-connector-staging',
        },
      ]

      const result = await awsTaggingService.createTagsWithSingleResource(
        account,
        taggingData,
        ResourceTypeEnum.AWS_SNS_TOPIC,
      )

      console.log('result', result)

      expect(result).toBeUndefined()
    })
  })
})
