/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/dms/dms-replication-instance/dms-replication-instance.service.spec.ts --slient=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import { DMSReplicationInstanceService } from './dms-replication-instance.service'

describe('Cloud DMS Replication Instance', () => {
  let client: DMSReplicationInstanceService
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
        DMSReplicationInstanceService,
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

    client = new DMSReplicationInstanceService(
      clientAccountService,
      securityService,
    )
  })

  it('should be defined', () => {
    expect(client).toBeDefined()
  })

  it(
    'should list dms replication instance',
    async () => {
      const result = await client.getListDataResources(account, 1)

      console.log({
        result: JSON.stringify(result),
      })

      expect(result.cloudData).toBeDefined()
      expect(result.cloudData.length).toBeGreaterThan(0)
    },
    200 * 1000,
  )
})
