import {
  Args,
  Float,
  Parent,
  Query,
  ResolveField,
  Resolver,
} from '@nestjs/graphql'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { DescribeClusterNodesArgs } from '@modules/cloud-resources/container/node/args/describe-cluster-nodes.args'
import { IPaginatedType } from '@common/abstractions/paginated.abstraction'
import { K8sNodeService } from '@modules/cloud-resources/container/node/k8s-node.service'
import { NodeCardOverviewEntity } from './entities/node-card-overview.entity'
import { NodeTopSpendEntity } from './entities/node-top-spend.entity'
import { DescribeNodesTopSpendArgs } from './args/describe-nodes-top-spend.args'
import { DescribeClusterNodeArgs } from '@modules/cloud-resources/container/node/args/describe-cluster-node.args'
import { AverageMonthlyCostArgs } from './args/average-monthly-cost.args'
import { ClusterNodeEntity } from './entities/cluster-node.entity'
import { ClusterNodesConnection } from './entities/cluster-nodes-connection.entity'
import { NodeCostOverviewEntity } from './entities/node-cost-overview.entity'
import { DescribeClusterNodeCostArgs } from './args/describe-cluster-node-cost.args'
import GraphQLJSON from 'graphql-type-json'
import { DescribeNodesUtilizationChartArgs } from './args/describe-nodes-utilization-chart.args'
import { CostTrendChartNodesQueryDto } from './args/cost-trend-chart-nodes.args'

@Resolver(() => ClusterNodeEntity)
export class K8sNodeResolver {
  constructor(private readonly k8sNodeService: K8sNodeService) {}

  // TODO: use guard
  @Query(() => ClusterNodesConnection, { name: 'DescribeClusterNodes' })
  async describeClusterNodes(
    @CurrentUser() user: CurrentUserInterface,
    @Args() describeClusterNodesArgs: DescribeClusterNodesArgs,
  ): Promise<IPaginatedType<ClusterNodeEntity>> {
    return this.k8sNodeService.describeClusterNodes(
      user,
      describeClusterNodesArgs,
    )
  }

  @Query(() => ClusterNodeEntity, { name: 'DescribeClusterNode' })
  async describeClusterNode(
    @CurrentUser() user: CurrentUserInterface,
    @Args() describeClusterNodeArgs: DescribeClusterNodeArgs,
  ): Promise<ClusterNodeEntity> {
    return this.k8sNodeService.describeNode(user, describeClusterNodeArgs)
  }

  @Query(() => [NodeCardOverviewEntity], { name: 'DescribeNodesOverview' })
  async describeNodesOverview(
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<NodeCardOverviewEntity[]> {
    return this.k8sNodeService.describeNodesOverview(user)
  }

  @Query(() => [NodeTopSpendEntity], { name: 'DescribeNodesTopSpend' })
  async describeNodesTopSpend(
    @CurrentUser() user: CurrentUserInterface,
    @Args() describeNodesTopSpendArgs: DescribeNodesTopSpendArgs,
  ): Promise<NodeTopSpendEntity[]> {
    return this.k8sNodeService.describeNodesTopSpend(
      user,
      describeNodesTopSpendArgs,
    )
  }

  @ResolveField('monthToDateCost', () => Number, { nullable: true })
  async monthToDateCost(@Parent() node: ClusterNodeEntity): Promise<number> {
    return this.k8sNodeService.getMonthToDateCost(node)
  }

  @ResolveField('averageMonthlyCost', () => Float, { nullable: true })
  async averageMonthlyCost(
    @Parent() node: ClusterNodeEntity,
    @Args({ nullable: true }) averageMonthlyCostArgs: AverageMonthlyCostArgs,
  ): Promise<number> {
    return this.k8sNodeService.getMonthlyAverageCost(
      node,
      averageMonthlyCostArgs,
    )
  }

  // TODO: implement late
  @Query(() => [NodeCostOverviewEntity])
  async DescribeOverviewNodeCost(
    @CurrentUser() user: CurrentUserInterface,
    @Args() describeClusterNodeCostArgs: DescribeClusterNodeCostArgs,
  ): Promise<NodeCostOverviewEntity[]> {
    return this.k8sNodeService.describeOverviewNodeCost(
      user,
      describeClusterNodeCostArgs.provider,
    )
  }

  @Query(() => GraphQLJSON, { name: 'describeNodesUtilizationCards' })
  async describeNodesUtilizationCards(
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.k8sNodeService.describeNodesUtilizationCards(user)
  }

  @Query(() => GraphQLJSON)
  async describeNodesUtilizationChart(
    @CurrentUser() user: CurrentUserInterface,
    @Args()
    describeNodesUtilizationChartArgs: DescribeNodesUtilizationChartArgs,
  ): Promise<any> {
    return this.k8sNodeService.describeNodesUtilizationChart(
      user,
      describeNodesUtilizationChartArgs,
    )
  }

  @Query(() => GraphQLJSON)
  async getCostTrendChartNodes(
    @CurrentUser() user: CurrentUserInterface,
    @Args('costTrendChartNodeQueryInput')
    dto: CostTrendChartNodesQueryDto,
  ): Promise<any> {
    return this.k8sNodeService.getCostTrendChartNodes(user, dto)
  }

  @ResolveField(() => Number, { nullable: true })
  async potentialSavings(
    @CurrentUser() user: CurrentUserInterface,
    @Parent() containerNode: ClusterNodeEntity,
  ): Promise<number> {
    return this.k8sNodeService.getNodePotentialSavings(user, containerNode)
  }
}
