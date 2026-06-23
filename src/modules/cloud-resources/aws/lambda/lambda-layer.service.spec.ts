/*
npm run test -- src/modules/cloud-resources/aws/lambda/lambda-layer.service.spec.ts --slient=false
*/

import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { Test, TestingModule } from '@nestjs/testing'
import { LambdaLayerService } from './lambda-layer.service'

describe('Lambda Layers', () => {
  let account: any
  let lambdaLayerService: LambdaLayerService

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
        LambdaLayerService,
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

    lambdaLayerService = new LambdaLayerService(
      clientAccountService,
      securityService,
    )
  })

  describe('listLayers', () => {
    it('should return an array of strings', async () => {
      const jobInfoId = 79

      const result = await lambdaLayerService.listLayers(account, jobInfoId)
      console.log('>>> result: ')
      console.dir(result, { depth: null })

      expect(result.cloudData).toBeInstanceOf(Array)
      expect(result.cloudData[0]).toBeInstanceOf(Object)
      expect(result.cloudData[0]).toHaveProperty('layerArn')
      expect(result.cloudData[0]).toHaveProperty('layerName')
      expect(result.cloudData[0]).toHaveProperty('version')
      expect(result.cloudData[0]).toHaveProperty('createdDate')
    })
  })
})
