import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByResourceTypeScalarWhereInput } from './cost-weekly-by-resource-type-scalar-where.input';
import { Type } from 'class-transformer';
import { CostWeeklyByResourceTypeUpdateManyMutationInput } from './cost-weekly-by-resource-type-update-many-mutation.input';

@InputType()
export class CostWeeklyByResourceTypeUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => CostWeeklyByResourceTypeScalarWhereInput, {nullable:false})
    @Type(() => CostWeeklyByResourceTypeScalarWhereInput)
    where!: CostWeeklyByResourceTypeScalarWhereInput;

    @Field(() => CostWeeklyByResourceTypeUpdateManyMutationInput, {nullable:false})
    @Type(() => CostWeeklyByResourceTypeUpdateManyMutationInput)
    data!: CostWeeklyByResourceTypeUpdateManyMutationInput;
}
