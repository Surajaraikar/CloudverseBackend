import { Inject, Injectable } from '@nestjs/common'
import { ClientProxy } from '@nestjs/microservices'

export type AuditLogType = {
  requestId?: string
  userId: number
  organizationId: number
  action: string
  objectType?: string
  objectId?: number
  message?: string
  before?: any
  after?: any
  service: string
}

@Injectable()
export class AuditLogService {
  constructor(
    @Inject('AUDIT_LOG_SERVICE') private readonly auditLogService: ClientProxy,
  ) {}

  log(data: AuditLogType) {
    this.auditLogService.emit(process.env.RABBITMQ_AUDITLOG_PATTERN, data)
  }
}
