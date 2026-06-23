import {
  Logger,
  ParseIntPipe,
  InternalServerErrorException,
  UseGuards,
} from '@nestjs/common'
import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql'

import { CurrentUser } from '@common/decorators/current-user.decorator'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'
import { Permissions } from '@common/decorators/permissions.decorator'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'

import { ReportService } from '../services/report.service'
import { ReportDefinitionService } from '../services/report-definition.service'
import { CreateReportDefinitionInput } from '../entities/create-report-definition.inputs'
import { UpdateReportDefinitionInput } from '../entities/update-report-definition.inputs'
import { ReportDefinitionEntity } from '../entities/report-definition.entity'
import { ReportOnDemandEntity } from '../entities/report-on-demand-csv.entity'
import { PaginatedReportDefinition } from '../entities/paginated-report-definition.entity'
import { FindManyReportDefinitionDto } from '../entities/find-many-report-definition.entity'
import { GenerateReportOnDemandGenericInput } from '../entities/gen-report-on-demand-base-input.entity'

@Resolver(() => ReportDefinitionEntity)
export class ReportDefinitionResolver {
  constructor(
    private readonly reportService: ReportService,
    private readonly reportDefinitionService: ReportDefinitionService,
  ) {}

  @Query(() => PaginatedReportDefinition, { name: 'reportDefinitions' })
  getReportDefinitions(
    @Args() dto: FindManyReportDefinitionDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.reportDefinitionService.getListReportDefinitions(user, dto)
  }

  @Query(() => ReportDefinitionEntity, { name: 'reportDefinition' })
  async getReportDefinition(
    @Args('id', { type: () => Int }, ParseIntPipe) id: number,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ReportDefinitionEntity> {
    return this.reportDefinitionService.getReportDefinition(user.orgId, id)
  }

  @Permissions(ACTION.DELETE, RESOURCE.REPORT)
  @UseGuards(PermissionsGuard)
  @Mutation(() => [ReportDefinitionEntity], { name: 'deleteReportDefinitions' })
  async deleteReportDefinitions(
    @Args('ids', { type: () => [Int], nullable: false }) ids: number[],
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<Pick<ReportDefinitionEntity, 'id' | 'isDeleted'>[]> {
    return await this.reportDefinitionService.deleteReportDefinitions(
      user.orgId,
      ids,
    )
  }

  @Permissions(ACTION.ADD, RESOURCE.REPORT)
  @UseGuards(PermissionsGuard)
  @Mutation(() => ReportDefinitionEntity, { name: 'createReportDefinition' })
  async createReportDefinition(
    @CurrentUser() user: CurrentUserInterface,
    @Args('createReportDefinitionInput') dto: CreateReportDefinitionInput,
  ) {
    try {
      return await this.reportDefinitionService.createReportDefinition(
        user,
        dto,
      )
    } catch (error) {
      // TODO: need to cover all errors
      this.logger.error(error.message, error.stack)
      throw error
    }
  }

  @Permissions(ACTION.MODIFY, RESOURCE.REPORT)
  @UseGuards(PermissionsGuard)
  @Mutation(() => ReportDefinitionEntity, { name: 'updateReportDefinition' })
  async updateReportDefinition(
    @CurrentUser() user: CurrentUserInterface,
    @Args('updateReportDefinitionInput') dto: UpdateReportDefinitionInput,
  ) {
    try {
      return await this.reportDefinitionService.updateReportDefinition(
        user,
        dto,
      )
    } catch (error) {
      this.logger.error(error.message, error.stack)
      throw error
    }
  }

  @Mutation(() => ReportOnDemandEntity, { name: 'generateReportOnDemand' })
  async generateOnDemandReport(
    @Args('generateReportOnDemandInput')
    dto: GenerateReportOnDemandGenericInput,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    try {
      return this.reportService.generateReportOnDemand(user, dto)
    } catch (error) {
      this.logger.error(
        `Genernate on-demand report - ${dto.category} - ${dto.type}. Error: ${error.message}`,
        error.stack,
      )
      throw new InternalServerErrorException('Something went wrong')
    }
  }

  // private
  private logger = new Logger(this.constructor.name)
}
