/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/comprehendmedical/phi-detection-job/phi-detection-job.service.spec.ts --slient=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import { ComprehendMedicalPHIDetectionJobService } from './phi-detection-job.service'

describe('Comprehend Medical PHI Detection Job', () => {
  let comprehendMedicalPHIDetectionJobService: ComprehendMedicalPHIDetectionJobService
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
        ComprehendMedicalPHIDetectionJobService,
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

    comprehendMedicalPHIDetectionJobService =
      new ComprehendMedicalPHIDetectionJobService(
        clientAccountService,
        securityService,
      )
  })

  it('should be defined', () => {
    expect(comprehendMedicalPHIDetectionJobService).toBeDefined()
  })

  it('should list PHI detection job', async () => {
    const result =
      await comprehendMedicalPHIDetectionJobService.getListPHIDetectionJob(
        account,
        1,
      )
    expect(result.cloudData).toBeDefined()
    expect(result.cloudData.length).toBeGreaterThan(0)
  })
})
