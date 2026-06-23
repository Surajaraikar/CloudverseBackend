import { CloudProvider } from '@prisma/client'
import { IsEnum, IsNotEmpty } from 'class-validator'

export class SyncIntegrationDto {
  @IsNotEmpty()
  @IsEnum(CloudProvider)
  provider: CloudProvider
}
