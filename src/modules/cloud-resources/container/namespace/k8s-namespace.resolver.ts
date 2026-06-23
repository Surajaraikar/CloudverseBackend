import { Args, Query, Resolver } from '@nestjs/graphql'
import { IPaginatedType } from '../../../../common/abstractions/paginated.abstraction'
import { CurrentUser } from '../../../../common/decorators/current-user.decorator'
import { CurrentUserInterface } from '../../../../common/interfaces/current-user.interface'
import { DescribeClusterNamespacesArgs } from '../k8s-cluster/args/describe-cluster-namespaces.args'
import { ClusterNamespacesConnection } from '../k8s-cluster/entities/cluster-list-namespaces.entity'
import { ClusterNamespaceEntity } from '../k8s-cluster/entities/cluster-namespace.entity'
import { K8sNamespaceService } from './k8s-namespace.service'
import { GraphQLJSON } from 'graphql-type-json'
import { DescribeNamespaceArgs } from '@modules/cloud-resources/container/k8s-cluster/args/describe-namespace.args'
import { CostTrendChartNameSpaceQueryDto } from './args/cost-trend-chart-namespace.args'
import { DescribeNameSpaceUtilizationChartArgs } from './args/describe-namespaces-utilization-chart.args'

@Resolver()
export class K8sNamespaceResolver {
  constructor(private readonly k8sNamespaceService: K8sNamespaceService) {}

  // TODO: use guard
  @Query(() => ClusterNamespacesConnection)
  async describeClusterNamespaces(
    @CurrentUser() user: CurrentUserInterface,
    @Args() describeClusterNamespacesArgs: DescribeClusterNamespacesArgs,
  ): Promise<IPaginatedType<ClusterNamespaceEntity>> {
    return this.k8sNamespaceService.describeClusterNamespaces(
      user,
      describeClusterNamespacesArgs,
    )
  }

  @Query(() => GraphQLJSON)
  async describeNamespace(
    @CurrentUser() user: CurrentUserInterface,
    @Args() describeNamespaceArgs: DescribeNamespaceArgs,
  ): Promise<any> {
    return this.k8sNamespaceService.describeNamespace(
      user,
      describeNamespaceArgs.id,
    )
  }

  @Query(() => GraphQLJSON)
  async getTop3NameSpaces(@CurrentUser() user: CurrentUserInterface) {
    return this.k8sNamespaceService.getCostTopNameSpaces(user)
  }

  @Query(() => GraphQLJSON)
  async getCostTrendChartNameSpaces(
    @CurrentUser() user: CurrentUserInterface,
    @Args('costTrendChartNameSpaceQueryInput')
    dto: CostTrendChartNameSpaceQueryDto,
  ): Promise<any> {
    return this.k8sNamespaceService.getCostTrendChartNameSpaces(user, dto)
  }

  @Query(() => GraphQLJSON)
  async describeOverviewNameSpaces(
    @CurrentUser() user: CurrentUserInterface,
    @Args() describeNamespaceArgs: DescribeNamespaceArgs,
  ): Promise<any> {
    return this.k8sNamespaceService.describeOverviewNameSpaces(
      user,
      describeNamespaceArgs,
    )
  }

  @Query(() => GraphQLJSON)
  async describeNamespacesUtilizationChart(
    @CurrentUser() user: CurrentUserInterface,
    @Args()
    describeNameSpaceUtilizationChartArgs: DescribeNameSpaceUtilizationChartArgs,
  ): Promise<any> {
    return this.k8sNamespaceService.describeNamespacesUtilizationChart(
      user,
      describeNameSpaceUtilizationChartArgs,
    )
  }
}
