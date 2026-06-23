import { AwsElasticBeanstalkConfigTemplateService } from './aws/aws.service'
import { ElastiBeanstalkConfigTemplateService } from './elastic-beanstalk-config-template.service'
import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    AwsElasticBeanstalkConfigTemplateService,
    ElastiBeanstalkConfigTemplateService,
  ],
  exports: [ElastiBeanstalkConfigTemplateService],
})
export class ElasticBeanstalkConfigTemplateModule {}
