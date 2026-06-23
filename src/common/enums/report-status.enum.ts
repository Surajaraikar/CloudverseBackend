import { registerEnumType } from '@nestjs/graphql'

export enum ReportStatus {
  ACTIVE = 'ACTIVE',
  EXPIRED = 'EXPIRED',
}

registerEnumType(ReportStatus, {
  name: 'ReportStatus',
  description: 'ReportStatus',
})
