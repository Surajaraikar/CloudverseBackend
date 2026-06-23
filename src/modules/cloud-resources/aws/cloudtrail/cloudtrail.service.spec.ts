/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/cloudtrail/cloudtrail.service.spec.ts --silent=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { SecurityService } from '../../../security/security.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { CloudTrailService } from '@modules/cloud-resources/aws/cloudtrail/cloudtrail.service'

describe('Cloudtrail', () => {
  let cloudTrailService: CloudTrailService
  let account: any

  beforeAll(async () => {
    jest.setTimeout(600000)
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
        CloudTrailService,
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

    cloudTrailService = new CloudTrailService(
      clientAccountService,
      securityService,
    )
  })

  it('should be defined', () => {
    expect(cloudTrailService).toBeDefined()
  })

  it('should list log trails', async () => {
    const result = await cloudTrailService.listTrails(account, 1)
    expect(result.cloudData).toBeDefined()
    expect(result.cloudData.length).toBeGreaterThan(0)
  })
})
