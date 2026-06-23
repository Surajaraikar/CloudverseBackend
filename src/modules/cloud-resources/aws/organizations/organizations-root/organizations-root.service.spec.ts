/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/organizations/organizations-account/organizations-root.service.spec.ts --slient=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import { OrganizationsRootService } from './organizations-root.service'

describe('Organizattions Root', () => {
  let organizationsRootService: OrganizationsRootService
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
        OrganizationsRootService,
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

    organizationsRootService = new OrganizationsRootService(
      clientAccountService,
      securityService,
    )
  })

  it('should be defined', () => {
    expect(organizationsRootService).toBeDefined()
  })

  it('should list ogranizations root', async () => {
    const result = await organizationsRootService.getListOrganizationsRoot(
      account,
      1,
    )
    expect(result.cloudData).toBeDefined()
    expect(result.cloudData.length).toBeGreaterThan(0)
  })
})
