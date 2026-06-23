/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/sns/sns-subscription.services.spec.ts --slient=false
*/

import { Test, TestingModule } from '@nestjs/testing'
import { SecurityService } from '@modules/security/security.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClientAccountService } from '../client-account/client-account.service'
import { SNSSubscriptionService } from '@modules/cloud-resources/aws/sns/sns-subscription.service'

describe('SNS Subscriptions', () => {
  // Integration type
  let account
  let subscriptionService: SNSSubscriptionService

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
        SNSSubscriptionService,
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

    subscriptionService = new SNSSubscriptionService(
      clientAccountService,
      securityService,
    )
  })

  describe('listSubscriptions', () => {
    it('should return an array of strings', async () => {
      const jobInfoId = 79
      const subscriptions = await subscriptionService.listSubscriptions(
        account,
        jobInfoId,
      )
      // console.log(subscriptions)
      expect(subscriptions.cloudData).toBeInstanceOf(Array)
      expect(subscriptions.syncStatus).toBe('SUCCESS')
      expect(subscriptions.regions).toBeInstanceOf(Array)
      expect(subscriptions.regions.length).toBeGreaterThan(0)
    })
  })
})
