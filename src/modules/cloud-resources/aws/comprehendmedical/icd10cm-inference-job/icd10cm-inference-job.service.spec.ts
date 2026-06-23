/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/comprehendmedical/icd10cm-inference-job/icd10cm-inference-job.service.spec.ts --slient=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import { ComprehendMedicalICD10CMInferenceJobService } from './icd10cm-inference-job.service'

describe('Comprehend Medical ICD10CM Inference Job', () => {
  let comprehendMedicalICD10CMInferenceJobService: ComprehendMedicalICD10CMInferenceJobService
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
        ComprehendMedicalICD10CMInferenceJobService,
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

    comprehendMedicalICD10CMInferenceJobService =
      new ComprehendMedicalICD10CMInferenceJobService(
        clientAccountService,
        securityService,
      )
  })

  it('should be defined', () => {
    expect(comprehendMedicalICD10CMInferenceJobService).toBeDefined()
  })

  it('should list ICD10CM inference job', async () => {
    const result =
      await comprehendMedicalICD10CMInferenceJobService.getListICD10CMInferenceJob(
        account,
        1,
      )
    expect(result.cloudData).toBeDefined()
    expect(result.cloudData.length).toBeGreaterThan(0)
  })
})
