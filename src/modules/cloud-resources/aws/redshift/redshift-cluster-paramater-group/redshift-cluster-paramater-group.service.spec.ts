/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/redshift/redshift-cluster-paramater-group/redshift-cluster-paramater-group.service.spec.ts --slient=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import { RedshiftClusterParamaterGroupService } from './redshift-cluster-paramater-group.service'

describe('Cloud Redshift Paramater Group', () => {
  let client: RedshiftClusterParamaterGroupService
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
        RedshiftClusterParamaterGroupService,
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

    client = new RedshiftClusterParamaterGroupService(
      clientAccountService,
      securityService,
    )
  })

  it('should be defined', () => {
    expect(client).toBeDefined()
  })

  it(
    'should list redshift paramater group',
    async () => {
      const result = await client.getListDataResources(account, 1)

      console.log({
        cloudData: JSON.stringify(result.cloudData),
      })

      expect(result.cloudData).toBeDefined()
      expect(result.cloudData.length).toBeGreaterThan(0)
    },
    200 * 1000,
  )
})
