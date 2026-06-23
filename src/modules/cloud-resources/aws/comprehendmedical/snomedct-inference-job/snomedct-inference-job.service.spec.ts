/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/comprehendmedical/snomedct-inference-job/snomedct-inference-job.service.spec.ts --slient=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import { ComprehendMedicalSNOMEDCTInferenceJobService } from './snomedct-inference-job.service'

describe('Comprehend Medical SNOMEDCT Inference Job', () => {
  let comprehendMedicalSNOMEDCTInferenceJobService: ComprehendMedicalSNOMEDCTInferenceJobService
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
        ComprehendMedicalSNOMEDCTInferenceJobService,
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

    comprehendMedicalSNOMEDCTInferenceJobService =
      new ComprehendMedicalSNOMEDCTInferenceJobService(
        clientAccountService,
        securityService,
      )
  })

  it('should be defined', () => {
    expect(comprehendMedicalSNOMEDCTInferenceJobService).toBeDefined()
  })

  it('should list SNOMEDCT inference job', async () => {
    const result =
      await comprehendMedicalSNOMEDCTInferenceJobService.getListSNOMEDCTInferenceJob(
        account,
        1,
      )
    expect(result.cloudData).toBeDefined()
    expect(result.cloudData.length).toBeGreaterThan(0)
  })
})
