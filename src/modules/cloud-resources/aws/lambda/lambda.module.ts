import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { ClientAccountService } from '../client-account/client-account.service'
import { LambdaFunctionService } from '@modules/cloud-resources/aws/lambda/lambda-function.service'
import { LambdaLayerService } from '@modules/cloud-resources/aws/lambda/lambda-layer.service'
import { LambdaLayerVersionService } from '@modules/cloud-resources/aws/lambda/lambda-layer-version.service'
import { LambdaAliasService } from './lambda-alias.service'
import { LambdaEventSourceMappingService } from '@modules/cloud-resources/aws/lambda/lambda-event-source-mapping.service'

@Module({
  imports: [SecurityModule],
  providers: [
    LambdaFunctionService,
    LambdaLayerService,
    LambdaLayerVersionService,
    LambdaAliasService,
    LambdaEventSourceMappingService,
    ClientAccountService,
  ],
  exports: [
    LambdaFunctionService,
    LambdaLayerService,
    LambdaLayerVersionService,
    LambdaAliasService,
    LambdaEventSourceMappingService,
  ],
})
export class LambdaModule {}
