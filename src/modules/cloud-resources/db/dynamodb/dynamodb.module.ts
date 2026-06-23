import { Module } from '@nestjs/common'
import { DynamodbService } from './dynamodb.service'
import { AwsDynamoDBTableService } from './aws/aws.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [DynamodbService, AwsDynamoDBTableService],
  exports: [DynamodbService],
})
export class DynamodbModule {}
