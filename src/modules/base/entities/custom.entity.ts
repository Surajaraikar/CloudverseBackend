import { Field, Int, ObjectType } from '@nestjs/graphql'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

@ObjectType()
export class CustomIntegration {
  @Field(() => Int, { nullable: true })
  id: number

  @Field(() => CloudProvider, { nullable: true })
  provider: CloudProvider
}

@ObjectType()
export class CustomJobInfo {
  @Field(() => CustomIntegration, { nullable: true })
  integration: CustomIntegration
}

@ObjectType()
export class CustomResourceData {
  @Field(() => Int, { nullable: true })
  id: number

  @Field(() => CustomJobInfo, { nullable: true })
  jobInfo: CustomJobInfo
}
