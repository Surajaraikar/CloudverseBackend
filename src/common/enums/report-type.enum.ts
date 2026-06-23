import { registerEnumType } from '@nestjs/graphql'
import { ReportType } from '@prisma/client'

registerEnumType(ReportType, {
  name: 'ReportType',
  description: 'ReportType',
})

export { ReportType }

export type ReportRangeTime = {
  startDate: Date
  endDate: Date
}

export enum ReportAggregatedBy {
  ASSET = 'ASSET',
  ACCOUNT = 'ACCOUNT',
  SERVICE = 'SERVICE',
  PROVIDER = 'PROVIDER',
  ASSET_CATEGORY = 'ASSET_CATEGORY',
  PERSPECTIVE = 'PERSPECTIVE',
  PERSPECTIVE_ENTITY = 'PERSPECTIVE_ENTITY',
  ORGANIZATIONAL_PERSPECTIVE = 'ORGANIZATIONAL_PERSPECTIVE',
}

registerEnumType(ReportAggregatedBy, {
  name: 'ReportAggregatedBy',
  description: 'ReportAggregatedBy',
})
