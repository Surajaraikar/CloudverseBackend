import { Test, TestingModule } from '@nestjs/testing'
import { PrismaService } from '../prisma/prisma.service'
import { HuaweiCpuUtilizationMetricsService } from './cpu-utilization/huawei-cpu-utilization-metrics.service'

describe('RecommendationsService', () => {
  let cpuUtilizationMetricsService: HuaweiCpuUtilizationMetricsService
  let prismaService: PrismaService
  let module: TestingModule

  beforeEach(async () => {
    module = await Test.createTestingModule({
      providers: [HuaweiCpuUtilizationMetricsService, PrismaService],
    }).compile()
    cpuUtilizationMetricsService =
      module.get<HuaweiCpuUtilizationMetricsService>(
        HuaweiCpuUtilizationMetricsService,
      )
    prismaService = module.get<PrismaService>(PrismaService)
  })

  it('should be defined', () => {
    expect(cpuUtilizationMetricsService).toBeDefined()
  })

  it('should return a list of cpu utilization metrics', async function () {
    const integration = await prismaService.integration.findFirst({
      where: {
        id: 1,
        orgId: 1,
        isDeleted: false,
      },
    })
    // console.log('integration :>> ', integration)
    const result = await cpuUtilizationMetricsService.fetchAll(1, integration)
    console.log('result :>> ', result)
    // expect(cpuUtilizationMetrics).toBeGreaterThan(0)
  })
})
