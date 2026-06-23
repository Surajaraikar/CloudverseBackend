/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/sns-topic.service.spec.ts --slient=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { SecurityService } from '@modules/security/security.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { SNSTopicService } from '@modules/cloud-resources/aws/sns/sns-topic.service'
import { ClientAccountService } from '../client-account/client-account.service'

describe('SNS Service', () => {
  // Integration type
  let account
  let snsService: SNSTopicService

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
        ClientAccountService,
        SNSTopicService,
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
    const clientAccountService = new ClientAccountService(securityService)

    snsService = new SNSTopicService(clientAccountService, securityService)
  })

  describe('listTopics', () => {
    it('should return an array of strings', async () => {
      const jobInfoId = 79
      const sns = await snsService.listTopics(account, jobInfoId)
      console.log(sns)
      expect(sns).toBeInstanceOf(Array)
      expect(typeof sns[0]).toBe('string')
    })
  })
})
