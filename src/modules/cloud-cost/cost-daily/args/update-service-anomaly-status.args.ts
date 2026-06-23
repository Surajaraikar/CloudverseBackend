import { Field, InputType, Int } from '@nestjs/graphql'
import { IsDate, IsEnum, IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator'
import { ServiceAnomalyStatus } from '@common/enums/service-anomaly-status.enum'

@InputType()
export class UpdateServiceAnomalyStatusInput {
  @Field(() => String)
  @IsString()
  @IsNotEmpty()
  serviceName!: string

  @Field(() => Date)
  @IsDate()
  date!: Date

  @Field(() => ServiceAnomalyStatus)
  @IsEnum(ServiceAnomalyStatus)
  newStatus!: ServiceAnomalyStatus

  @Field(() => String, { nullable: true })
  @IsString()
  @IsOptional()
  reason?: string

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  integrationId?: number

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  identity?: string
}
