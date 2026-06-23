import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyScalarWhereInput } from './cost-weekly-scalar-where.input';
import { Type } from 'class-transformer';
import { CostWeeklyUpdateManyMutationInput } from './cost-weekly-update-many-mutation.input';

@InputType()
export class CostWeeklyUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => CostWeeklyScalarWhereInput, {nullable:false})
    @Type(() => CostWeeklyScalarWhereInput)
    where!: CostWeeklyScalarWhereInput;

    @Field(() => CostWeeklyUpdateManyMutationInput, {nullable:false})
    @Type(() => CostWeeklyUpdateManyMutationInput)
    data!: CostWeeklyUpdateManyMutationInput;
}
