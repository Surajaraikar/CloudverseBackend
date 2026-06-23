import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { SecurityService } from '@modules/security/security.service'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { CognitoUserPoolService } from '@modules/cloud-resources/aws/cognito/cognito-user-pool.service'

describe('Cognito User Pool', () => {
  let cognitoUserPoolService: CognitoUserPoolService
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

    cognitoUserPoolService = new CognitoUserPoolService(
      clientAccountService,
      securityService,
    )
  })

  it('should be defined', () => {
    expect(cognitoUserPoolService).toBeDefined()
  })

  it('should list apps', async () => {
    const result = await cognitoUserPoolService.listUserPools(account, 1)
    console.dir(result, { depth: null })
    expect(result.cloudData).toBeDefined()
    expect(result.cloudData.length).toBeGreaterThan(0)
  })
})
