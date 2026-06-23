import { Args, Int, Mutation, Resolver } from '@nestjs/graphql'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import { JobOutput } from '@common/dtos/job.ouput'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { CustomRecommendationGenerationService } from './custom-recommendation-generation.service'
import { UseGuards } from '@nestjs/common'
import { Permissions } from '@common/decorators/permissions.decorator'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'

@Resolver()
export class CustomRecommendationGenerationResolver {
  constructor(
    private readonly generationService: CustomRecommendationGenerationService,
  ) {}

  /**
   * Used for development (local environment) purposes
   */
  // @Mutation(() => JobOutput, {
  //   name: 'generateCustomRecommendationByIntegrationId',
  // })
  // generateCustomRecommendation(
  //   @Args('integrationId', { type: () => Int, nullable: true })
  //   integrationId: number,
  //   @CurrentUser() user: CurrentUserInterface,
  // ) {
  //   return this.generationService.syncByIntegrationId(user.orgId, integrationId)
  // }
}
