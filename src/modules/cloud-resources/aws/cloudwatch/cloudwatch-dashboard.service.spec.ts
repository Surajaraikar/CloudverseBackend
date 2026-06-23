/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/client-account --slient=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { SecurityService } from '../../../security/security.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { CloudwatchDashboardService } from '@modules/cloud-resources/aws/cloudwatch/cloudwatch-dashboard.service'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'

describe('Cloudwatch Dashboard', () => {
  let dashboardService: CloudwatchDashboardService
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
        CloudwatchDashboardService,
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
    dashboardService = new CloudwatchDashboardService(
      clientAccountService,
      securityService,
    )
  })

  it('should return an array of strings', async () => {
    const jobInfoId = 79
    const functions = await dashboardService.listDashboards(account, jobInfoId)
    console.dir(functions, { depth: null })

    expect(functions.cloudData).toBeInstanceOf(Array)
    expect(functions.syncStatus).toBe('SUCCESS')
    expect(functions.regions).toBeInstanceOf(Array)
    expect(functions.regions.length).toBeGreaterThan(0)
  })
})
