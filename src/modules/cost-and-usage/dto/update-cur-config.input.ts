import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { Field, InputType, Int } from '@nestjs/graphql'

@InputType()
export class UpdateCurConfigInput {
  @Field(() => Int, { nullable: false })
  integrationId!: number

  @Field(() => CloudProvider, { nullable: false })
  provider!: CloudProvider

  @Field(() => String, { nullable: true })
  bucketName?: string // for AWS

  @Field(() => String, { nullable: true })
  bucketRegion?: string // for AWS

  @Field(() => String, { nullable: true })
  reportPrefix?: string // for AWS

  @Field(() => String, { nullable: true })
  reportName?: string // for AWS

  @Field(() => String, { nullable: true })
  curType?: string // for AWS

  @Field(() => String, { nullable: true })
  exportName?: string // for AWS

  @Field(() => String, { nullable: true })
  type?: string // for Azure

  @Field(() => String, { nullable: true })
  name?: string // for Azure

  @Field(() => String, { nullable: true })
  storageAccount?: string // for Azure

  @Field(() => String, { nullable: true })
  storageContainer?: string // for Azure

  @Field(() => String, { nullable: true })
  storageDirectory?: string // for Azure
}
