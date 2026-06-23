import { Args, Query, Resolver } from '@nestjs/graphql'
import { TagService } from './tag.service'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import { FindManyTagQuery } from './dto/find-many-tag.input'
import { DataFilter } from '../data-filter/entities/data-filter.entity'
@Resolver()
export class TagResolver {
  constructor(private readonly tagService: TagService) {}

  @Query(() => [String], { name: 'tagFindAllKeyValue' })
  findAllKeyValue(@CurrentUser() user: CurrentUserInterface) {
    return this.tagService.findAllKeyValue(user.orgId)
  }

  @Query(() => [DataFilter], { name: 'getAllExistingTag' })
  getAllExistingTag(
    @CurrentUser() user: CurrentUserInterface,
    @Args('getExistingTagQuery', {
      type: () => FindManyTagQuery,
      nullable: true,
    })
    query: FindManyTagQuery,
  ) {
    return this.tagService.listTagFilterByOrg(user.orgId, query)
  }
}
