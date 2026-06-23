/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/cloudwatch/cloudwatch-log.service.spec.ts --slient=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { SecurityService } from '../../../security/security.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { CloudwatchLogService } from '@modules/cloud-resources/aws/cloudwatch/cloudwatch-log.service'

describe('Cloudwatch Log', () => {
  let cloudwatchLogService: CloudwatchLogService
  let account: any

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
        CloudwatchLogService,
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

    cloudwatchLogService = new CloudwatchLogService(
      clientAccountService,
      securityService,
    )
  })

  it('should be defined', () => {
    expect(cloudwatchLogService).toBeDefined()
  })

  it('should list log groups', async () => {
    const result = await cloudwatchLogService.listLogGroups(account, 1)
    console.dir(result, { depth: null })
    expect(result.cloudData).toBeDefined()
    expect(result.cloudData.length).toBeGreaterThan(0)
  })
})
