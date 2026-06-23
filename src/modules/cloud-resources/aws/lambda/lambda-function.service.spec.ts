import { LambdaFunctionService } from './lambda-function.service'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { Test, TestingModule } from '@nestjs/testing'

describe('Lambda Functions', () => {
  let account
  let lambdaService: LambdaFunctionService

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
        LambdaFunctionService,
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

    lambdaService = new LambdaFunctionService(
      clientAccountService,
      securityService,
    )
  })

  describe('listFunctions', () => {
    it('should return an array of strings', async () => {
      const jobInfoId = 79
      const functions = await lambdaService.listFunctions(account, jobInfoId)
      console.log(functions)

      expect(functions.cloudData).toBeInstanceOf(Array)
      expect(functions.syncStatus).toBe('SUCCESS')
      expect(functions.regions).toBeInstanceOf(Array)
      expect(functions.regions.length).toBeGreaterThan(0)
    })
  })
})
