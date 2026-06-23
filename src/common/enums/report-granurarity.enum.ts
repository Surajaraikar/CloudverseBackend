import { registerEnumType } from '@nestjs/graphql'
import { ReportGranularityType } from '@prisma/client'

registerEnumType(ReportGranularityType, {
  name: 'ReportGranularityType',
  description: 'ReportGranularityType',
})

export { ReportGranularityType }
