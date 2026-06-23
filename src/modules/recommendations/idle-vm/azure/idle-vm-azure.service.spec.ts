import { Test, TestingModule } from '@nestjs/testing'
import { PrismaService } from '../../../prisma/prisma.service'
import { AzureIdleVmRecommendationService } from './idle-vm-azure.service'

describe('AzureIdleVmRecommendationService', () => {
  let recommendation: AzureIdleVmRecommendationService
  let prismaService: PrismaService
  let module: TestingModule

  beforeEach(async () => {
    module = await Test.createTestingModule({
      providers: [PrismaService, AzureIdleVmRecommendationService],
    }).compile()

    recommendation = module.get<AzureIdleVmRecommendationService>(
      AzureIdleVmRecommendationService,
    )

    prismaService = module.get<PrismaService>(PrismaService)
  })

  afterEach(async () => {
    await module.close()
  })

  it('should be defined', () => {
    expect(recommendation).toBeDefined()
  })

  describe('fetchAll', () => {
    it('should return a recommendation', async () => {
      const integration = await prismaService.integration.findFirst({
        where: {
          id: 1,
          orgId: 2,
          isDeleted: false,
        },
      })

      const recommendations = await recommendation.fetchAll(integration)
      console.log('recommendations :>> ', recommendations)
    })

    it('should dissmiss a recommendation', async () => {
      const integration = await prismaService.integration.findFirst({
        where: {
          id: 1,
          orgId: 2,
          isDeleted: false,
        },
      })

      const rec = await prismaService.recommendation.findFirst({
        where: { id: 9 },
      })
      if (rec) {
        await recommendation.dismissRecommendation(integration, rec)
      }
    })
  })
})
