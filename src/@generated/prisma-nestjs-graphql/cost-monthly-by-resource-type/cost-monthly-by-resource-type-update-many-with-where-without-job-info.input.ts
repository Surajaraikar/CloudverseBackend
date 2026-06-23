import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByResourceTypeScalarWhereInput } from './cost-monthly-by-resource-type-scalar-where.input';
import { Type } from 'class-transformer';
import { CostMonthlyByResourceTypeUpdateManyMutationInput } from './cost-monthly-by-resource-type-update-many-mutation.input';

@InputType()
export class CostMonthlyByResourceTypeUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => CostMonthlyByResourceTypeScalarWhereInput, {nullable:false})
    @Type(() => CostMonthlyByResourceTypeScalarWhereInput)
    where!: CostMonthlyByResourceTypeScalarWhereInput;

    @Field(() => CostMonthlyByResourceTypeUpdateManyMutationInput, {nullable:false})
    @Type(() => CostMonthlyByResourceTypeUpdateManyMutationInput)
    data!: CostMonthlyByResourceTypeUpdateManyMutationInput;
}
