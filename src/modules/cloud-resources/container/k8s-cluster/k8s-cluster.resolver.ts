import {
  Args,
  Float,
  Parent,
  Query,
  ResolveField,
  Resolver,
  Int,
} from '@nestjs/graphql'
import GraphQLJSON from 'graphql-type-json'

import { CurrentUser } from '@common/decorators/current-user.decorator'
import { IPaginatedType } from '@common/abstractions/paginated.abstraction'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { K8sClusterService } from '@modules/cloud-resources/container/k8s-cluster/k8s-cluster.service'
import { K8sClusterEntity } from '@modules/cloud-resources/container/k8s-cluster/entities/k8s-cluster.entity'
import { ClusterConnection } from '@modules/cloud-resources/container/k8s-cluster/entities/cluster-connection.entity'
import { ClusterResourceDataEntity } from '@modules/cloud-resources/container/k8s-cluster/entities/cluster-resource-data.entity'
import { ClusterCardOverviewEntity } from '@modules/cloud-resources/container/k8s-cluster/entities/cluster-card-overview.entity'
import { AverageMonthlyCostArgs } from '@modules/cloud-resources/container/node/args/average-monthly-cost.args'
import { OverviewNodesArgs } from '@modules/cloud-resources/container/k8s-cluster/entities/overview-nodes.args'
import { DescribeClusterResourceDataArgs } from '@modules/cloud-resources/container/k8s-cluster/args/describe-cluster-resource-data.args'

import { ClusterConfigurationEntity } from './entities/cluster-configurations.entity'
import { InstallAgentCommand } from './entities/k8s-cluster-install-agent-command.entity'
import { DescribeClusterArgs } from './args/describe-cluster.args'
import { DescribeClusterCostArgs } from './args/describe-cluster-cost.args'
import { ClusterCostOverviewEntity } from './args/cluster-cost-overview.entity'
import { CostTrendChartClustersQueryDto } from './args/cost-trend-chart-clusters.args'
import { DescribeClustersUtilizationChartArgs } from './args/describe-clusters-utilization-chart.args'

// TODO: Activate permissions guard
// @UseGuards(PermissionsGuard)
@Resolver(() => K8sClusterEntity)
export class K8sClusterResolver {
  constructor(private readonly k8sClusterService: K8sClusterService) {}

  @Query(() => [ClusterCardOverviewEntity])
  async DescribeClustersOverview(
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ClusterCardOverviewEntity[]> {
    return this.k8sClusterService.describeClustersOverview(user)
  }

  @Query(() => ClusterConnection)
  async DescribeClusters(
    @CurrentUser() user: CurrentUserInterface,
    @Args() describeClustersArgs: DescribeClusterResourceDataArgs,
  ): Promise<IPaginatedType<ClusterResourceDataEntity>> {
    return this.k8sClusterService.describeClusters(user, describeClustersArgs)
  }

  @Query(() => K8sClusterEntity)
  async DescribeCluster(
    @CurrentUser() user: CurrentUserInterface,
    @Args() describeClusterArgs: DescribeClusterArgs,
  ): Promise<K8sClusterEntity> {
    return this.k8sClusterService.describeCluster(user, describeClusterArgs)
  }

  @ResolveField(() => Number)
  async monthToDateCost(@Parent() cluster: K8sClusterEntity): Promise<number> {
    return this.k8sClusterService.getMonthToDateCost(cluster)
  }

  @ResolveField(() => [ClusterConfigurationEntity])
  async configurations(
    @Parent() cluster: K8sClusterEntity,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<any[]> {
    return this.k8sClusterService.getConfiguration(cluster, user)
  }

  @ResolveField('averageMonthlyCost', () => Float, { nullable: true })
  async averageMonthlyCost(
    @Parent() cluster: K8sClusterEntity,
    @Args({ nullable: true }) averageMonthlyCostArgs: AverageMonthlyCostArgs,
  ): Promise<number> {
    return this.k8sClusterService.getMonthlyAverageCost(
      cluster,
      averageMonthlyCostArgs,
    )
  }

  @ResolveField(() => OverviewNodesArgs, { nullable: true })
  async overviewNodes(
    @Parent() cluster: K8sClusterEntity,
  ): Promise<OverviewNodesArgs> {
    return this.k8sClusterService.getOverviewNodes(cluster)
  }

  @Query(() => InstallAgentCommand, { name: 'getInstallAgentCommand' })
  async GetInstallAgentCommand(
    @CurrentUser() user: CurrentUserInterface,
    @Args('clusterId', { type: () => Int })
    clusterId: number,
  ): Promise<InstallAgentCommand> {
    return this.k8sClusterService.getInstallAgentCommand(user, clusterId)
  }

  @Query(() => [ClusterCostOverviewEntity])
  async DescribeOverviewClusterCost(
    @CurrentUser() user: CurrentUserInterface,
    @Args() describeClusterCostArgs: DescribeClusterCostArgs,
  ): Promise<any> {
    return this.k8sClusterService.describeOverviewClusterCost(
      user,
      describeClusterCostArgs,
    )
  }

  @Query(() => GraphQLJSON)
  async describeClustersUtilizationChart(
    @CurrentUser() user: CurrentUserInterface,
    @Args()
    describeClustersUtilizationChartArgs: DescribeClustersUtilizationChartArgs,
  ): Promise<any> {
    return this.k8sClusterService.describeClustersUtilizationChart(
      user,
      describeClustersUtilizationChartArgs,
    )
  }

  @Query(() => GraphQLJSON)
  async getCostTrendChartClusters(
    @CurrentUser() user: CurrentUserInterface,
    @Args('costTrendChartClusterQueryInput')
    dto: CostTrendChartClustersQueryDto,
  ): Promise<any> {
    return this.k8sClusterService.getCostTrendChartClusters(user, dto)
  }

  @ResolveField(() => Number, { nullable: true })
  async potentialSavings(
    @Parent() container: K8sClusterEntity,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<number> {
    return this.k8sClusterService.getClusterPotentialSavings(user, container)
  }
}
