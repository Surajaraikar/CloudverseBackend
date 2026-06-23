import { ArgsType, Field } from '@nestjs/graphql'

@ArgsType()
export class SkuAzureVmDetailsDto {
  @Field(() => String, { nullable: false })
  vmName: string
}

@ArgsType()
export class SkuAwsEc2DetailsDto {
  @Field(() => String, { nullable: false })
  instanceType: string
}

@ArgsType()
export class SkuAwsRdsDetailsDto {
  @Field(() => String, { nullable: false })
  instanceType: string
}

@ArgsType()
export class SkuGcpComputeDetailsDto extends SkuAwsEc2DetailsDto {}
