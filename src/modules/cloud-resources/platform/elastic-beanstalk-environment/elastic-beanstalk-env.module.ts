import { AwsElasticBeanstalkEnvService } from './aws/aws.service'
import { ElastiBeanstalkEnvService } from './elastic-beanstalk-env.service'
import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [AwsElasticBeanstalkEnvService, ElastiBeanstalkEnvService],
  exports: [ElastiBeanstalkEnvService],
})
export class ElasticBeanstalkEnvModule {}
