import { Test, TestingModule } from '@nestjs/testing'
import { PrismaService } from '../prisma/prisma.service'
import { StatisticService } from './statistic.service'
import moment from 'moment'

describe('RecommendationsService', () => {
  let statisticService: StatisticService
  let prismaService: PrismaService
  let module: TestingModule

  beforeEach(async () => {
    module = await Test.createTestingModule({
      providers: [StatisticService, PrismaService],
    }).compile()
    statisticService = module.get<StatisticService>(StatisticService)
    prismaService = module.get<PrismaService>(PrismaService)
  })

  it('should be defined', () => {
    expect(statisticService).toBeDefined()
  })

  it('should fetch statistic', async function () {
    const integration = await prismaService.integration.findFirst({
      where: {
        id: 1,
        orgId: 1,
        isDeleted: false,
      },
    })
    const startDate = moment.utc(moment().subtract(1, 'day').startOf('day'))
    const endDate = moment.utc(moment().subtract(1, 'day').endOf('day'))
    await statisticService.syncByOrgId(startDate, endDate, 2)
    // for (let i = 0; i < 5; i++) {
    //   startDate.subtract(1, 'day')
    //   endDate.subtract(1, 'day')
    // }
    // console.log('integration :>> ', integration)

    // expect(cpuUtilizationMetrics).toBeGreaterThan(0)
  })
})
