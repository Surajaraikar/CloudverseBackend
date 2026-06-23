/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/waf-v2/waf-v2-web-regex-patttern-set/waf-v2-web-regex-patttern-set.service.spec.ts --slient=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import { WAFV2RegexPatternSetService } from './waf-v2-web-regex-patttern-set.service'

describe('WAF V2 RegexPatternSet', () => {
  let wafV2RegexPatternSetService: WAFV2RegexPatternSetService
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
        WAFV2RegexPatternSetService,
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

    wafV2RegexPatternSetService = new WAFV2RegexPatternSetService(
      clientAccountService,
      securityService,
    )
  })

  it('should be defined', () => {
    expect(wafV2RegexPatternSetService).toBeDefined()
  })

  it('should list waf v2 regex pattern set', async () => {
    const result =
      await wafV2RegexPatternSetService.getListWAFV2RegexPatternSet(account, 1)
    expect(result.cloudData).toBeDefined()
    expect(result.cloudData.length).toBeGreaterThan(0)
  })
})
