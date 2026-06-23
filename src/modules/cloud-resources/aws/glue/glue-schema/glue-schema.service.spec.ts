/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/glue/glue-schema/glue-schema.service.spec.ts --slient=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import { GlueSchemaService } from './glue-schema.service'

describe('Cloud Glue Schema', () => {
  let client: GlueSchemaService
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
        GlueSchemaService,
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

    client = new GlueSchemaService(clientAccountService, securityService)
  })

  it('should be defined', () => {
    expect(client).toBeDefined()
  })

  it(
    'should list glue schema',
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
