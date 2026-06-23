import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { SecurityService } from '@modules/security/security.service'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { DrsSourceServerService } from '@modules/cloud-resources/aws/drs/drs-source-server.service'

describe('DRS Source Server', () => {
  let drsSourceServerService: DrsSourceServerService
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
        DrsSourceServerService,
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

    drsSourceServerService = new DrsSourceServerService(
      clientAccountService,
      securityService,
    )
  })

  it('should be defined', () => {
    expect(DrsSourceServerService).toBeDefined()
  })

  it('should list apps', async () => {
    const result = await drsSourceServerService.listDRSSource(account, 1)
    console.dir(result, { depth: null })
    expect(result.cloudData).toBeDefined()
    expect(result.cloudData.length).toBeGreaterThan(0)
  })
})
