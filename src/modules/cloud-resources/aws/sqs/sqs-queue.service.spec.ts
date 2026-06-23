/*
npm run test -- src/modules/cloud-resources/aws/sqs/ssm-document.service.spec.ts --slient=false
*/

import { SQSQueueService } from '@modules/cloud-resources/aws/sqs/sqs-queue.service'
import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { SecurityService } from '@modules/security/security.service'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'

describe('SQS Queues', () => {
  // Integration type
  let account
  let queueService: SQSQueueService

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
        SQSQueueService,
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

    queueService = new SQSQueueService(clientAccountService, securityService)
  })

  describe('listQueues', () => {
    it('should return an array of strings', async () => {
      const jobInfoId = 79
      const queues = await queueService.listQueues(account, jobInfoId)
      console.log(queues)

      expect(queues.cloudData).toBeInstanceOf(Array)
      expect(queues.syncStatus).toBe('SUCCESS')
      expect(queues.regions).toBeInstanceOf(Array)
      expect(queues.regions.length).toBeGreaterThan(0)
    })
  })
})
