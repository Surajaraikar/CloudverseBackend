import { PerspectiveType } from '@prisma/client'
import { ArgsType } from '@nestjs/graphql'

@ArgsType()
export class QueryNoOfAssetDto {
  productIds: number[]
  perspectiveType: PerspectiveType
}
