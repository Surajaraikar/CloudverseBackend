/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/dms/dms-replication-subnet-group/dms-replication-subnet-group.service.spec.ts --slient=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import { DMSReplicationSubnetGroupService } from './dms-replication-subnet-group.service'

describe('Cloud DMS Replication Subnet Group', () => {
  let client: DMSReplicationSubnetGroupService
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
        DMSReplicationSubnetGroupService,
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

    client = new DMSReplicationSubnetGroupService(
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
