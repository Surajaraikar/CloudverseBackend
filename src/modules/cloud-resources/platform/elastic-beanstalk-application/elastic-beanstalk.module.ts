import { AwsElasticBeanstalkService } from './aws/aws.service'
import { ElastiBeanstalkService } from './elastic-beanstalk.service'
import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [AwsElasticBeanstalkService, ElastiBeanstalkService],
  exports: [ElastiBeanstalkService],
})
export class ElasticBeanstalkModule {}
