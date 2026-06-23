import { Test, TestingModule } from '@nestjs/testing'
import { RecommendationsService } from './recommendations.service'
import { CurrentUserInterface } from '../../common/interfaces/current-user.interface'
import { JobInfoModule } from '../job-info/job-info.module'
import { PrismaModule } from '../prisma/prisma.module'
import { RecommendationFactory } from './factories/recommendation.factory'
import { IdlePdModule } from './idle-pd/idle-pd.module'
import { IdleVmModule } from './idle-vm/idle-vm.module'
import { RightSizingVmModule } from './rightsizing-vm/rightsizing-vm.module'
import { FindAllRecommendationsArgs } from './dto/find-all-recommendations.args'
import { InsightsModule } from './insights/insights.module'
import { IdleImageModule } from './idle-image/idle-image.module'
import { IdleIpAddressModule } from './idle-ip-address/idle-ip-address.module'
import { RecommendationOrderField } from './dto/recommendation-order.input'
import { OrderDirection } from '../../common/graphql/order/order-direction'

const userMock: CurrentUserInterface = {
  id: 0,
  email: 'test@mail.com',
  orgId: 7,
  orgName: '',
  accessToken: '',
}
describe('RecommendationsService', () => {
  let recommendation: RecommendationsService
  let module: TestingModule

  beforeEach(async () => {
    module = await Test.createTestingModule({
      imports: [
        JobInfoModule,
        PrismaModule,
        IdlePdModule,
        IdleVmModule,
        RightSizingVmModule,
        InsightsModule,
        IdleImageModule,
        IdleIpAddressModule,
      ],
      providers: [RecommendationsService, RecommendationFactory],
    }).compile()

    recommendation = module.get<RecommendationsService>(RecommendationsService)
  })

  it('should be defined', () => {
    expect(recommendation).toBeDefined()
  })

  it('should return a list recommendations', async function () {
    const findAllRecommendationsArgs: FindAllRecommendationsArgs = {
      // filter: {
      //   resourceType: [RecommendationTypeEnum.IDLE_VM],
      // },
      filter: {},
      orderBy: [
        {
          field: RecommendationOrderField.assetName,
          direction: OrderDirection.asc,
        },
      ],
    }
    const recommendations = await recommendation.findAll(
      userMock,
      findAllRecommendationsArgs,
    )
    expect(recommendations).toBeGreaterThan(0)
  })

  // it('should return a recommendation', async function () {
  //   const mockRecommendationId = 1
  //   const recommendationModel = await recommendation.findOne(
  //     userMock.orgId,
  //     mockRecommendationId,
  //   )
  //   expect(recommendationModel).toEqual(0)
  // })
})
