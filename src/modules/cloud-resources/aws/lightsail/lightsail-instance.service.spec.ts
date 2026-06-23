/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/lightsail/lightsail-instance.service.spec.ts
*/

import { Test, TestingModule } from '@nestjs/testing'
import { SecurityService } from '../../../security/security.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { LightsailInstanceService } from '@modules/cloud-resources/aws/lightsail/lightsail-instance.service'

describe('Lightsail Instances', () => {
  let instanceService: LightsailInstanceService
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
        LightsailInstanceService,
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

    instanceService = new LightsailInstanceService(
      clientAccountService,
      securityService,
    )
  })

  it('should return an array of strings', async () => {
    const jobInfoId = 4338
    const functions = await instanceService.listInstances(account, jobInfoId)

    expect(functions.cloudData).toBeInstanceOf(Array)
    expect(functions.syncStatus).toBe('SUCCESS')
    expect(functions.regions).toBeInstanceOf(Array)
    expect(functions.regions.length).toBeGreaterThan(0)
  })
})
