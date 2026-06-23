import { ArgsType, Field, Int } from '@nestjs/graphql'
import { CloudProvider } from '@prisma/client'
import { IsOptional, IsEnum } from 'class-validator'

@ArgsType()
export class FindAllIntegrationForSetupWizardDto {
  @IsOptional()
  @IsEnum(CloudProvider)
  @Field(() => String, { nullable: true })
  provider?: keyof typeof CloudProvider

  @IsOptional()
  @Field(() => Int, { nullable: true })
  integrationId?: number
}
