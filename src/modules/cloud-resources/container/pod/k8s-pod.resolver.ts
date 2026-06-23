import { Args, Query, Resolver } from '@nestjs/graphql'
import { IPaginatedType } from '../../../../common/abstractions/paginated.abstraction'
import { CurrentUser } from '../../../../common/decorators/current-user.decorator'
import { CurrentUserInterface } from '../../../../common/interfaces/current-user.interface'
import { DescribeClusterPodsArgs } from '../k8s-cluster/args/describe-cluster-pods.args'
import { ClusterPodsConnection } from '../k8s-cluster/entities/cluster-list-pods.entity'
import { ClusterPodEntity } from '../k8s-cluster/entities/cluster-pod.entity'
import { K8sPodService } from './k8s-pod.service'
import { GraphQLJSON } from 'graphql-type-json'
import { DescribeClusterPodsStatusArgs } from '@modules/cloud-resources/container/k8s-cluster/args/describe-cluster-pods-status.args'
import { DescribePodArgs } from '@modules/cloud-resources/container/k8s-cluster/args/describe-pod.args'
import { DescribeOverviewPodsArgs } from '@modules/cloud-resources/container/pod/args/describe-overview-pods.args'
import { CostTrendChartPodsQueryDto } from './args/cost-trend-chart-pods.args'
import { DescribePodsUtilizationChartArgs } from '@modules/cloud-resources/container/pod/args/describe-pods-utilization-chart.args'

// TODO: use guard
@Resolver()
export class K8sPodResolver {
  constructor(private readonly k8sPodService: K8sPodService) {}

  // TODO: use guard
  @Query(() => ClusterPodsConnection)
  async describeClusterPods(
    @CurrentUser() user: CurrentUserInterface,
    @Args() describeClusterPodsArgs: DescribeClusterPodsArgs,
  ): Promise<IPaginatedType<ClusterPodEntity>> {
    return this.k8sPodService.describeClusterPods(user, describeClusterPodsArgs)
  }

  @Query(() => GraphQLJSON)
  async getPodsStatus(
    @CurrentUser() user: CurrentUserInterface,
    @Args() describeClusterPodsStatusArgs: DescribeClusterPodsStatusArgs,
  ) {
    return this.k8sPodService.getClusterPodsStatus(
      user,
      describeClusterPodsStatusArgs,
    )
  }

  @Query(() => GraphQLJSON)
  async describePod(
    @CurrentUser() user: CurrentUserInterface,
    @Args() describePodArgs: DescribePodArgs,
  ): Promise<any> {
    return this.k8sPodService.describePod(user, describePodArgs.id)
  }

  @Query(() => GraphQLJSON)
  async getTop5Pods(@CurrentUser() user: CurrentUserInterface) {
    return this.k8sPodService.getCostTopPods(user)
  }

  @Query(() => GraphQLJSON)
  async getTotalPodsCard(@CurrentUser() user: CurrentUserInterface) {
    return this.k8sPodService.getTotalPodsCard(user)
  }

  @Query(() => GraphQLJSON)
  async describeOverviewPods(
    @CurrentUser() user: CurrentUserInterface,
    @Args() describeOverviewPodsArgs: DescribeOverviewPodsArgs,
  ): Promise<any> {
    return this.k8sPodService.describeOverviewPods(
      user,
      describeOverviewPodsArgs,
    )
  }

  @Query(() => GraphQLJSON)
  async getCostTrendChartPods(
    @CurrentUser() user: CurrentUserInterface,
    @Args('costTrendChartPodQueryInput')
    dto: CostTrendChartPodsQueryDto,
  ): Promise<any> {
    return this.k8sPodService.getCostTrendChartPods(user, dto)
  }

  @Query(() => GraphQLJSON, { name: 'describePodsUtilizationCards' })
  async describePodsUtilizationCards(
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.k8sPodService.describePodsUtilizationCards(user)
  }

  @Query(() => GraphQLJSON)
  async describePodsUtilizationChart(
    @CurrentUser() user: CurrentUserInterface,
    @Args() describePodsUtilizationChartArgs: DescribePodsUtilizationChartArgs,
  ): Promise<any> {
    return this.k8sPodService.describePodsUtilizationChart(
      user,
      describePodsUtilizationChartArgs,
    )
  }
}
