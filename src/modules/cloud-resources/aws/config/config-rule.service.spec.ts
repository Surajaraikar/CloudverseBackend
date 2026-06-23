import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { SecurityService } from '@modules/security/security.service'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { ConfigRuleService } from '@modules/cloud-resources/aws/config/config-rule.service'

describe('Config Rule', () => {
  let configRuleService: ConfigRuleService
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
        ConfigRuleService,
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

    configRuleService = new ConfigRuleService(
      clientAccountService,
      securityService,
    )
  })

  it('should be defined', () => {
    expect(configRuleService).toBeDefined()
  })

  it('should list apps', async () => {
    const result = await configRuleService.listConfigRule(account, 1)
    console.dir(result, { depth: null })
    expect(result.cloudData).toBeDefined()
    expect(result.cloudData.length).toBeGreaterThan(0)
  })
})
