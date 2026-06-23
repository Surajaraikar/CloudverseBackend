/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/orgnizations/orgnizations-account/orgnizations-account.service.spec.ts --slient=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import { OrganizationsAccountService } from './organizations-account.service'

describe('Organizattions Account', () => {
  let organizationsAccountService: OrganizationsAccountService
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
        OrganizationsAccountService,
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

    organizationsAccountService = new OrganizationsAccountService(
      clientAccountService,
      securityService,
    )
  })

  it('should be defined', () => {
    expect(organizationsAccountService).toBeDefined()
  })

  it('should list ogranizations account', async () => {
    const result = await organizationsAccountService.getListOrganizationAccount(
      account,
      1,
    )
    expect(result.cloudData).toBeDefined()
    expect(result.cloudData.length).toBeGreaterThan(0)
  })
})
