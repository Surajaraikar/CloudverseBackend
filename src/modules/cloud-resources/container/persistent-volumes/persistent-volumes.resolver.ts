import { Args, Query, Resolver } from '@nestjs/graphql'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { PersistentVolumesService } from './persistent-volumes.service'
import { PersistentVolumesOverviewEntity } from './entities/pv-card-overview.entity'
import { DescribePVInput } from './args/describe-pv.dto'
import { DescribePVFilterInput } from './args/describe-pv-filter.dto'
import { PersistentVolumesEntity } from './entities/pv.entity'
import { PersistentVolumeDetailEntity } from './entities/pv-detail.entity'
import { DescribePVDetailInput } from './args/describe-pv-detail.dto'
import { PersistentVolumeClaimDetailEntity } from './entities/pvc-detail.entity'
import { DescribePVClaimDetailInput } from './args/describe-pvc-detail.dto'
import { DescribePVCostByTimeSeriesInput } from './args/describe-pv-cost-by-time-series.dto'
import { PersistentVolumesClaimEntity } from './entities/pvc.entity'
import { DescribePVCInput } from './args/describe-pvc.dto'
import { PVCostByTimeSeriesEntity } from './entities/pv-cost-by-time-series.entity'
import { DescribePVTopNodeBySpendInput } from './args/describe-pv-top-node-by-spend.dto'
import { PVPotentialSavingsEntity } from './entities/pv-potential-savings.entity'
import { DescribePVPotentialSavingsInput } from './args/describe-pv-potential-savings.dto'

// TODO: Activate permissions guard
// @UseGuards(PermissionsGuard)
@Resolver()
export class PersistentVolumesResolver {
  constructor(
    private readonly persistentVolumesService: PersistentVolumesService,
  ) {}

  @Query(() => [PersistentVolumesOverviewEntity])
  async DescribePersistentVolumesOverview(
    @CurrentUser() user: CurrentUserInterface,
    @Args('describePVInput') describePVInput: DescribePVInput,
  ): Promise<PersistentVolumesOverviewEntity[]> {
    return this.persistentVolumesService.describePersistentVolumesOverview(
      describePVInput,
      user,
    )
  }

  @Query(() => [PersistentVolumesEntity])
  async DescribePersistentVolumes(
    @CurrentUser() user: CurrentUserInterface,
    @Args('describePVFilterInput') describePVFilterInput: DescribePVFilterInput,
  ): Promise<PersistentVolumesEntity[]> {
    return this.persistentVolumesService.describePersistentVolumes(
      describePVFilterInput,
      user,
    )
  }

  @Query(() => [PVCostByTimeSeriesEntity])
  async DescribePVCostByTimeSeries(
    @CurrentUser() user: CurrentUserInterface,
    @Args('describePVCostByTimeSeriesInput')
    describePVCostByTimeSeriesInput: DescribePVCostByTimeSeriesInput,
  ): Promise<PVCostByTimeSeriesEntity[]> {
    return this.persistentVolumesService.describePVCostByTimeSeries(
      describePVCostByTimeSeriesInput,
      user,
    )
  }

  @Query(() => [PVCostByTimeSeriesEntity])
  async DescribePVTopNodeBySpend(
    @CurrentUser() user: CurrentUserInterface,
    @Args('describePVTopNodeBySpendInput')
    describePVTopNodeBySpendInput: DescribePVTopNodeBySpendInput,
  ): Promise<PVCostByTimeSeriesEntity[]> {
    return this.persistentVolumesService.describePVTopNodeBySpend(
      describePVTopNodeBySpendInput,
      user,
    )
  }

  @Query(() => [PVPotentialSavingsEntity])
  async DescribePVPotentialSavings(
    @CurrentUser() user: CurrentUserInterface,
    @Args('describePVPotentialSavingsInput')
    describePVPotentialSavingsInput: DescribePVPotentialSavingsInput,
  ): Promise<PVPotentialSavingsEntity[]> {
    return this.persistentVolumesService.describePVPotentialSavings(
      describePVPotentialSavingsInput,
      user,
    )
  }

  @Query(() => PersistentVolumeDetailEntity)
  async DescribePersistentVolumeDetail(
    @CurrentUser() user: CurrentUserInterface,
    @Args('describePVDetailInput') describePVDetailArgs: DescribePVDetailInput,
  ): Promise<PersistentVolumeDetailEntity> {
    return this.persistentVolumesService.describePVDetail(
      describePVDetailArgs,
      user,
    )
  }

  @Query(() => [PersistentVolumesOverviewEntity])
  async DescribePVCsOverview(
    @CurrentUser() user: CurrentUserInterface,
    @Args('describePVClaimOverViewInput')
    describePVClaimInput: DescribePVCInput,
  ): Promise<PersistentVolumesOverviewEntity[]> {
    return this.persistentVolumesService.describePVCsOverview(
      describePVClaimInput,
      user,
    )
  }

  @Query(() => [PersistentVolumesClaimEntity])
  async DescribePVCs(
    @CurrentUser() user: CurrentUserInterface,
    @Args('describePVClaimInput') describePVFilterInput: DescribePVFilterInput,
  ): Promise<PersistentVolumesClaimEntity[]> {
    return this.persistentVolumesService.describePVCs(
      describePVFilterInput,
      user,
    )
  }

  @Query(() => PersistentVolumeClaimDetailEntity)
  async DescribePVCDetail(
    @CurrentUser() user: CurrentUserInterface,
    @Args('describePVClaimDetailInput')
    describePVDeatailArgs: DescribePVClaimDetailInput,
  ): Promise<PersistentVolumeClaimDetailEntity> {
    return this.persistentVolumesService.describePVCDetail(
      describePVDeatailArgs,
      user,
    )
  }
}
