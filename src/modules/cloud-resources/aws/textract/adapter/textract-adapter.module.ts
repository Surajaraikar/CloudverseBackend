import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { TextractAdapterService } from '@modules/cloud-resources/aws/textract/adapter/textract-adapter.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, TextractAdapterService],
  exports: [TextractAdapterService],
})
export class TextractAdapterModule {}
