import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { TextractAdapterVersionService } from './textract-adapter-version.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, TextractAdapterVersionService],
  exports: [TextractAdapterVersionService],
})
export class TextractAdapterVersionModule {}
