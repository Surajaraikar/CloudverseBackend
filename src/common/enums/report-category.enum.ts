import { registerEnumType } from '@nestjs/graphql'
import { ReportCategoryType } from '@prisma/client'

registerEnumType(ReportCategoryType, {
  name: 'ReportCategoryType',
  description: 'ReportCategoryType',
})

export { ReportCategoryType }
