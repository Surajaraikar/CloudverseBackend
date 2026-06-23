import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { SecurityService } from '@modules/security/security.service'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { CognitoIdentityService } from '@modules/cloud-resources/aws/cognito/cognito-identity.service'

describe('Cognito Identity', () => {
  let cognitoIdentityService: CognitoIdentityService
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

    cognitoIdentityService = new CognitoIdentityService(
      clientAccountService,
      securityService,
    )
  })

  it('should be defined', () => {
    expect(cognitoIdentityService).toBeDefined()
  })

  it('should list apps', async () => {
    const result = await cognitoIdentityService.listIdentityPools(account, 1)
    console.dir(result, { depth: null })
    expect(result.cloudData).toBeDefined()
    expect(result.cloudData.length).toBeGreaterThan(0)
  })
})
