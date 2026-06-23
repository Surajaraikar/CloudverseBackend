import { AwsElasticBeanstalkVersionService } from './aws/aws.service'
import { ElastiBeanstalkVersionService } from './elastic-beanstalk-version.service'
import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [AwsElasticBeanstalkVersionService, ElastiBeanstalkVersionService],
  exports: [ElastiBeanstalkVersionService],
})
export class ElasticBeanstalkVersionModule {}
