import { InsightsService } from './insights.service'
import { Test, TestingModule } from '@nestjs/testing'
import { Integration } from '@prisma/client'
import { GCPRecommenderInsights } from '../../../common/constants/recommenders.constant'
import { InsightsModule } from './insights.module'
import { ZonesModule } from '../../cloud-resources/ce/zones/zones.module'

describe('InsightsService', () => {
  let insight: InsightsService
  let module: TestingModule

  beforeAll(async () => {
    module = await Test.createTestingModule({
      imports: [InsightsModule, ZonesModule],
      providers: [InsightsService],
    }).compile()
    insight = module.get<InsightsService>(InsightsService)
  })

  afterAll(async () => {
    await module.close()
  })

  it('should be defined', () => {
    expect(insight).toBeDefined()
  })

  describe('fetch', () => {
    it('should be return a list insight VM', async () => {
      const mockIntegration: Partial<Integration> = {
        cloudIdentity: 'ts-engineering-337304',
        credentials: null,
        provider: 'GCP',
      }
      const insights = await insight.fetchAll(
        mockIntegration,
        GCPRecommenderInsights.GCPRecommenderVMInsights.CPU_USAGE,
      )
      // TODO: remove it
      console.dir(insights, { depth: null })
      expect(insights.length).toBeGreaterThan(0)
    })
  })
})
