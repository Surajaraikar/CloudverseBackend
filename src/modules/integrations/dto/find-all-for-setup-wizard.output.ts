import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { IntegrationStatus } from '@generated/prisma-nestjs-graphql/prisma/integration-status.enum'
import { SetupWizardIntegrationDataTypeEnum } from '@common/enums/setup-wizard-integration-data.enum'
import { IntegrationMethod } from '@generated/prisma-nestjs-graphql/prisma/integration-method.enum'
import { IntegrationType } from '@generated/prisma-nestjs-graphql/prisma/integration-type.enum'

@ObjectType()
export class IntegrationSetupWizardDatum {
  @Field(() => SetupWizardIntegrationDataTypeEnum)
  type: SetupWizardIntegrationDataTypeEnum

  @Field(() => Float, { nullable: true })
  value?: number
}

@ObjectType()
export class FindAllIntegrationForSetupWizardOutput {
  @Field(() => Int)
  id: number

  @Field(() => String)
  name: string

  @Field(() => IntegrationStatus)
  status: string

  @Field(() => String, { nullable: true })
  message: string | null

  @Field(() => CloudProvider)
  provider: string

  @Field(() => Boolean)
  isConnected: boolean

  @Field(() => IntegrationMethod)
  integrationMethod: string

  @Field(() => IntegrationType)
  integrationType: string

  @Field(() => [IntegrationSetupWizardDatum], { nullable: true })
  data?: IntegrationSetupWizardDatum[]
}
