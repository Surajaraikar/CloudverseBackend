import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { SecurityService } from '@modules/security/security.service'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { AmplifyDomainService } from '@modules/cloud-resources/aws/amplify/amplify-domain.service'
import { AmplifyAppService } from '@modules/cloud-resources/aws/amplify/amplify-app.service'

describe('Amplify Domain', () => {
  let amplifyDomainService: AmplifyDomainService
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
        AmplifyDomainService,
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
    const amplifyAppService = new AmplifyAppService(
      clientAccountService,
      securityService,
    )

    amplifyDomainService = new AmplifyDomainService(
      clientAccountService,
      securityService,
      amplifyAppService,
    )
  })

  it('should be defined', () => {
    expect(amplifyDomainService).toBeDefined()
  })

  it('should list apps', async () => {
    const result = await amplifyDomainService.listAmplifyDomain(account, 1)
    console.dir(result, { depth: null })
    expect(result.cloudData).toBeDefined()
    expect(result.cloudData.length).toBeGreaterThan(0)
  })
})
