import { CurrentUser } from '@common/decorators/current-user.decorator'
import { Permissions } from '@common/decorators/permissions.decorator'
import { JobOutput } from '@common/dtos/job.ouput'
import {
  ACTION,
  RESOURCE,
  PermissionsGuard,
} from '@common/guards/permissions.guard'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { UseGuards } from '@nestjs/common'
import { Args, Int, Mutation, Resolver } from '@nestjs/graphql'
import { ThresholdObservationService } from './threshold-observation.service'

@Resolver()
export class ThresholdObservationResolver {
  constructor(
    private readonly thresholdObservationService: ThresholdObservationService,
  ) {}

  /**
   * Used for development (local environment) purposes
   */
  // @Mutation(() => JobOutput)
  // syncThresholdObservationByIntegrationId(
  //   @Args('integrationId', { type: () => Int, nullable: false })
  //   integrationId: number,
  //   @CurrentUser() user: CurrentUserInterface,
  // ) {
  //   return this.thresholdObservationService.syncByIntegrationId(
  //     user.orgId,
  //     integrationId,
  //   )
  // }
}
