import { Args, Context, Query, Resolver } from '@nestjs/graphql'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { AnnouncementEntity } from './entities/announcement.entity'
import { AnnouncementsQueryInput } from './dto/announcements-query.input'
import { AnnouncementsQueryService } from './announcements-query.service'

@Resolver(() => AnnouncementEntity)
export class AnnouncementsResolver {
  constructor(
    private readonly announcementsQueryService: AnnouncementsQueryService,
  ) {}

  @Query(() => [AnnouncementEntity], { name: 'announcementsLatest' })
  async announcementsLatest(
    @CurrentUser() user: CurrentUserInterface,
    @Args('query', { type: () => AnnouncementsQueryInput, nullable: true })
    query?: AnnouncementsQueryInput,
    @Context() ctx?: { req?: { headers?: Record<string, string> } },
  ) {
    const headerOrgId = Number(ctx?.req?.headers?.['x-org-id'])
    const orgId =
      user?.orgId ?? (Number.isNaN(headerOrgId) ? undefined : headerOrgId)

    return this.announcementsQueryService.findLatest(query, orgId)
  }
}
