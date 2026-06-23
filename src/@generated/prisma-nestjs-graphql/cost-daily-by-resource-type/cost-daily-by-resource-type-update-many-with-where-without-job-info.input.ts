import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByResourceTypeScalarWhereInput } from './cost-daily-by-resource-type-scalar-where.input';
import { Type } from 'class-transformer';
import { CostDailyByResourceTypeUpdateManyMutationInput } from './cost-daily-by-resource-type-update-many-mutation.input';

@InputType()
export class CostDailyByResourceTypeUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => CostDailyByResourceTypeScalarWhereInput, {nullable:false})
    @Type(() => CostDailyByResourceTypeScalarWhereInput)
    where!: CostDailyByResourceTypeScalarWhereInput;

    @Field(() => CostDailyByResourceTypeUpdateManyMutationInput, {nullable:false})
    @Type(() => CostDailyByResourceTypeUpdateManyMutationInput)
    data!: CostDailyByResourceTypeUpdateManyMutationInput;
}
