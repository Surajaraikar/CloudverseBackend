/*
npm run test -- src/modules/cloud-resources/aws/ --slient=false
*/

import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { Test, TestingModule } from '@nestjs/testing'
import { SESIdentityService } from '@modules/cloud-resources/aws/ses/ses-identity.service'

describe('SES Identity', () => {
  let account: any
  let sesIdentityService: SESIdentityService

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
        SESIdentityService,
      ],
    }).compile()

    account = {
      provider: 'AWS',
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      },
      cloudIdentity: process.env.AWS_ACCOUNT_ID,
    }

    const securityService = module.get<SecurityService>(SecurityService)
    const clientAccountService = new ClientAccountService(securityService)

    sesIdentityService = new SESIdentityService(
      clientAccountService,
      securityService,
    )
  })

  describe('listLayers', () => {
    it('should return an array of strings', async () => {
      const jobInfoId = 79

      const result = await sesIdentityService.listIdentities(account, jobInfoId)
      expect(result).toBeDefined()
      expect(result.cloudData).toBeDefined()
    })
  })
})
