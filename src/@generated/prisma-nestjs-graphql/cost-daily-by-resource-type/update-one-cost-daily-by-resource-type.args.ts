import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByResourceTypeUpdateInput } from './cost-daily-by-resource-type-update.input';
import { Type } from 'class-transformer';
import { CostDailyByResourceTypeWhereUniqueInput } from './cost-daily-by-resource-type-where-unique.input';

@ArgsType()
export class UpdateOneCostDailyByResourceTypeArgs {

    @Field(() => CostDailyByResourceTypeUpdateInput, {nullable:false})
    @Type(() => CostDailyByResourceTypeUpdateInput)
    data!: CostDailyByResourceTypeUpdateInput;

    @Field(() => CostDailyByResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByResourceTypeWhereUniqueInput)
    where!: CostDailyByResourceTypeWhereUniqueInput;
}
