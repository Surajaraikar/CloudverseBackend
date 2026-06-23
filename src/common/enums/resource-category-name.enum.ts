import { registerEnumType } from '@nestjs/graphql'

export enum ResourceCategoryNameEnum {
  // https://cloudverse.atlassian.net/browse/MCP-4149
  REST = 'Rest',
}

registerEnumType(ResourceCategoryNameEnum, {
  name: 'ResourceCategoryNameEnum',
  description: 'ResourceCategoryNameEnum',
})
