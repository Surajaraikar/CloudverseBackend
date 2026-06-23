import { Field, InputType } from '@nestjs/graphql'
import { NullableStringFieldUpdateOperationsInput } from '../../../@generated/prisma-nestjs-graphql/prisma/nullable-string-field-update-operations.input'
import { ResourceTypeUpdateOneRequiredWithoutJobInfoNestedInput } from '../../../@generated/prisma-nestjs-graphql/resource-type/resource-type-update-one-required-without-job-info-nested.input'
import { EnumJobStatusFieldUpdateOperationsInput } from '../../../@generated/prisma-nestjs-graphql/prisma/enum-job-status-field-update-operations.input'
import { BoolFieldUpdateOperationsInput } from '../../../@generated/prisma-nestjs-graphql/prisma/bool-field-update-operations.input'

@InputType()
export class JobInfoUpdateInput {
  @Field(() => NullableStringFieldUpdateOperationsInput, { nullable: true })
  name?: NullableStringFieldUpdateOperationsInput

  @Field(() => ResourceTypeUpdateOneRequiredWithoutJobInfoNestedInput, {
    nullable: true,
  })
  resourceType?: ResourceTypeUpdateOneRequiredWithoutJobInfoNestedInput

  @Field(() => EnumJobStatusFieldUpdateOperationsInput, { nullable: true })
  status?: EnumJobStatusFieldUpdateOperationsInput

  @Field(() => BoolFieldUpdateOperationsInput, { nullable: true })
  isDeleted?: BoolFieldUpdateOperationsInput
}
