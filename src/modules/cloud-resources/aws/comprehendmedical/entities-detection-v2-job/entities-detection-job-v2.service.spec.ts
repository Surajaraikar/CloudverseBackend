/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/comprehendmedical/entities-detection-v2-job/entities-detection-job-v2.service.spec.ts --slient=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import { ComprehendMedicalEntitiesDetectionV2JobService } from './entities-detection-job-v2.service'

describe('Comprehend Medical Entities Detection V2 Job', () => {
  let comprehendMedicalEntitiesDetectionV2JobService: ComprehendMedicalEntitiesDetectionV2JobService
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
        ComprehendMedicalEntitiesDetectionV2JobService,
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

    comprehendMedicalEntitiesDetectionV2JobService =
      new ComprehendMedicalEntitiesDetectionV2JobService(
        clientAccountService,
        securityService,
      )
  })

  it('should be defined', () => {
    expect(comprehendMedicalEntitiesDetectionV2JobService).toBeDefined()
  })

  it('should list entities detection job v2', async () => {
    const result =
      await comprehendMedicalEntitiesDetectionV2JobService.getListEntitiesDetectionV2Job(
        account,
        1,
      )
    expect(result.cloudData).toBeDefined()
    expect(result.cloudData.length).toBeGreaterThan(0)
  })
})
