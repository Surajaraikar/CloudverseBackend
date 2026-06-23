/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/textract/adapter/textract-adapter.service.spec.ts --slient=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import { TextractAdapterService } from '@modules/cloud-resources/aws/textract/adapter/textract-adapter.service'

describe('Textract Adapter', () => {
  let textractAdapterService: TextractAdapterService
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
        TextractAdapterService,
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

    textractAdapterService = new TextractAdapterService(
      clientAccountService,
      securityService,
    )
  })

  it('should be defined', () => {
    expect(textractAdapterService).toBeDefined()
  })

  it('should list textract adataper', async () => {
    const result = await textractAdapterService.getTextractApader(account, 1)
    expect(result.cloudData).toBeDefined()
    expect(result.cloudData.length).toBeGreaterThan(0)
  })
})
