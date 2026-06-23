import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByResourceTypeUpdateManyMutationInput } from './cost-weekly-by-resource-type-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CostWeeklyByResourceTypeWhereInput } from './cost-weekly-by-resource-type-where.input';

@ArgsType()
export class UpdateManyCostWeeklyByResourceTypeArgs {

    @Field(() => CostWeeklyByResourceTypeUpdateManyMutationInput, {nullable:false})
    @Type(() => CostWeeklyByResourceTypeUpdateManyMutationInput)
    data!: CostWeeklyByResourceTypeUpdateManyMutationInput;

    @Field(() => CostWeeklyByResourceTypeWhereInput, {nullable:true})
    @Type(() => CostWeeklyByResourceTypeWhereInput)
    where?: CostWeeklyByResourceTypeWhereInput;
}
