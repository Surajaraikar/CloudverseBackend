import { Test, TestingModule } from '@nestjs/testing'
import { GcpIdleVmRecommendationService } from './idle-vm-gcp.service'
import { Integration } from '@prisma/client'
import { ZonesModule } from '../../../cloud-resources/ce/zones/zones.module'

describe('GcpIdleVmRecommendationService', () => {
  let recommendation: GcpIdleVmRecommendationService
  let module: TestingModule

  beforeEach(async () => {
    module = await Test.createTestingModule({
      imports: [ZonesModule],
      providers: [GcpIdleVmRecommendationService],
    }).compile()

    recommendation = module.get<GcpIdleVmRecommendationService>(
      GcpIdleVmRecommendationService,
    )
  })

  afterEach(async () => {
    await module.close()
  })

  it('should be defined', () => {
    expect(recommendation).toBeDefined()
  })

  describe('fetchAll', () => {
    it('should return a recommendation', async () => {
      const mockIntegration: Partial<Integration> = {
        cloudIdentity: 'ts-engineering-337304',
        credentials: null,
        provider: 'GCP',
      }
      const recommendations = await recommendation.fetchAll(mockIntegration)
      expect(recommendations.length).toBeGreaterThan(1)
    })
  })
})
