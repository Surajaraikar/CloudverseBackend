import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { Field, ObjectType } from '@nestjs/graphql'
import { GraphQLJSON } from 'graphql-type-json'

@ObjectType()
export class InstanceSpec {
  @Field(() => String)
  label: string

  @Field(() => String)
  key: string

  @Field(() => GraphQLJSON)
  value: any
}

@ObjectType()
export class SkuAzureVmDetails {
  @Field(() => CloudProvider, { nullable: false })
  provider: CloudProvider

  @Field(() => String, { nullable: false })
  vmName: string

  @Field(() => [InstanceSpec])
  basicSpecs: InstanceSpec[]

  @Field(() => [InstanceSpec])
  additionalSpecs: InstanceSpec[]
}

@ObjectType()
export class SkuAwsEc2Details {
  @Field(() => CloudProvider, { nullable: false })
  provider: CloudProvider

  @Field(() => String, { nullable: false })
  instanceType: string

  @Field(() => [InstanceSpec])
  basicSpecs: InstanceSpec[]

  @Field(() => [InstanceSpec])
  additionalSpecs: InstanceSpec[]
}

@ObjectType()
export class SkuAwsRdsDetails {
  @Field(() => CloudProvider, { nullable: false })
  provider: CloudProvider

  @Field(() => String, { nullable: false })
  instanceType: string

  @Field(() => [InstanceSpec])
  basicSpecs: InstanceSpec[]

  @Field(() => [InstanceSpec])
  additionalSpecs: InstanceSpec[]
}

@ObjectType()
export class SkuGcpComputeDetails extends SkuAwsEc2Details {}
