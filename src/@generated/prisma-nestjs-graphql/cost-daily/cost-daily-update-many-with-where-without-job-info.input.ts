import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyScalarWhereInput } from './cost-daily-scalar-where.input';
import { Type } from 'class-transformer';
import { CostDailyUpdateManyMutationInput } from './cost-daily-update-many-mutation.input';

@InputType()
export class CostDailyUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => CostDailyScalarWhereInput, {nullable:false})
    @Type(() => CostDailyScalarWhereInput)
    where!: CostDailyScalarWhereInput;

    @Field(() => CostDailyUpdateManyMutationInput, {nullable:false})
    @Type(() => CostDailyUpdateManyMutationInput)
    data!: CostDailyUpdateManyMutationInput;
}
