/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/waf-v2/waf-ipset/waf-v2-ipset.service.spec.ts --slient=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import { WAFV2IPSetService } from './waf-v2-ipset.service'

describe('WAF V2 IPSet', () => {
  let wafV2IpsetService: WAFV2IPSetService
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
        WAFV2IPSetService,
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

    wafV2IpsetService = new WAFV2IPSetService(
      clientAccountService,
      securityService,
    )
  })

  it('should be defined', () => {
    expect(wafV2IpsetService).toBeDefined()
  })

  it('should list waf v2 ipset', async () => {
    const result = await wafV2IpsetService.getListWAFV2IPSet(account, 1)
    expect(result.cloudData).toBeDefined()
    expect(result.cloudData.length).toBeGreaterThan(0)
  })
})
