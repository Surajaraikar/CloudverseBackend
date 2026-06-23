import { Test, TestingModule } from '@nestjs/testing'
import { AmplifyAppService } from '@modules/cloud-resources/aws/amplify/amplify-app.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { SecurityService } from '@modules/security/security.service'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'

describe('Amplify App', () => {
  let amplifyAppService: AmplifyAppService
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
        AmplifyAppService,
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

    amplifyAppService = new AmplifyAppService(
      clientAccountService,
      securityService,
    )
  })

  it('should be defined', () => {
    expect(amplifyAppService).toBeDefined()
  })

  it('should list apps', async () => {
    const result = await amplifyAppService.listAmplifyApps(account, 1)
    console.dir(result, { depth: null })
    expect(result.cloudData).toBeDefined()
    expect(result.cloudData.length).toBeGreaterThan(0)
  })
})
