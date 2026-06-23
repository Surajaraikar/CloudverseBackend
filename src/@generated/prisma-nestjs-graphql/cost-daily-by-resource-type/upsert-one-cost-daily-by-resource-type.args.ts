import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByResourceTypeWhereUniqueInput } from './cost-daily-by-resource-type-where-unique.input';
import { Type } from 'class-transformer';
import { CostDailyByResourceTypeCreateInput } from './cost-daily-by-resource-type-create.input';
import { CostDailyByResourceTypeUpdateInput } from './cost-daily-by-resource-type-update.input';

@ArgsType()
export class UpsertOneCostDailyByResourceTypeArgs {

    @Field(() => CostDailyByResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByResourceTypeWhereUniqueInput)
    where!: CostDailyByResourceTypeWhereUniqueInput;

    @Field(() => CostDailyByResourceTypeCreateInput, {nullable:false})
    @Type(() => CostDailyByResourceTypeCreateInput)
    create!: CostDailyByResourceTypeCreateInput;

    @Field(() => CostDailyByResourceTypeUpdateInput, {nullable:false})
    @Type(() => CostDailyByResourceTypeUpdateInput)
    update!: CostDailyByResourceTypeUpdateInput;
}
