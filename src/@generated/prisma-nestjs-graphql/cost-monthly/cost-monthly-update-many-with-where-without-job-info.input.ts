import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyScalarWhereInput } from './cost-monthly-scalar-where.input';
import { Type } from 'class-transformer';
import { CostMonthlyUpdateManyMutationInput } from './cost-monthly-update-many-mutation.input';

@InputType()
export class CostMonthlyUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => CostMonthlyScalarWhereInput, {nullable:false})
    @Type(() => CostMonthlyScalarWhereInput)
    where!: CostMonthlyScalarWhereInput;

    @Field(() => CostMonthlyUpdateManyMutationInput, {nullable:false})
    @Type(() => CostMonthlyUpdateManyMutationInput)
    data!: CostMonthlyUpdateManyMutationInput;
}
