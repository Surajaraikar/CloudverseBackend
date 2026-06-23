import { Module } from '@nestjs/common'
import { UgoEvaluationProjectService } from './ugo-evaluation-project.service'
import { HuaweiUgoEvaluationProjectService } from './huawei/huawei.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [UgoEvaluationProjectService, HuaweiUgoEvaluationProjectService],
  exports: [UgoEvaluationProjectService],
})
export class UgoEvaluationProjectModule {}
