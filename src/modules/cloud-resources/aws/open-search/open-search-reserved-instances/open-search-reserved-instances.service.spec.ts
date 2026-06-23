/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/open-search/open-search-reserved-instances/open-search-reserved-instances.service.spec.ts --slient=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import { OpenSearchReservedInstanceService } from './open-search-reserved-instances.service'

describe('OpenSearch Reserved Instance', () => {
  let service: OpenSearchReservedInstanceService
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
        OpenSearchReservedInstanceService,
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

    service = new OpenSearchReservedInstanceService(
      clientAccountService,
      securityService,
    )
  })

  it('should be defined', () => {
    expect(service).toBeDefined()
  })

  it('should list opensearch reserved instance', async () => {
    const result = await service.getListDataResources(account, 1)
    expect(result.cloudData).toBeDefined()
    expect(result.cloudData.length).toBeGreaterThan(0)
  })
})
