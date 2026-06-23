/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/comprehendmedical/rx-norm-inference-job/rx-norm-inference-job.service.spec.ts --slient=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import { ComprehendMedicalRxNormInferenceJobService } from './rx-norm-inference-job.service'

describe('Comprehend Medical Rx Norm Inference Job', () => {
  let comprehendMedicalRxNormInferenceJobService: ComprehendMedicalRxNormInferenceJobService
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
        ComprehendMedicalRxNormInferenceJobService,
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

    comprehendMedicalRxNormInferenceJobService =
      new ComprehendMedicalRxNormInferenceJobService(
        clientAccountService,
        securityService,
      )
  })

  it('should be defined', () => {
    expect(comprehendMedicalRxNormInferenceJobService).toBeDefined()
  })

  it('should list Rx norm inference job', async () => {
    const result =
      await comprehendMedicalRxNormInferenceJobService.getListRxNormInferenceJob(
        account,
        1,
      )
    expect(result.cloudData).toBeDefined()
    expect(result.cloudData.length).toBeGreaterThan(0)
  })
})
