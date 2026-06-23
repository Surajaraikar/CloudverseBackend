import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByResourceTypeWhereUniqueInput } from './cost-weekly-by-resource-type-where-unique.input';
import { Type } from 'class-transformer';
import { CostWeeklyByResourceTypeCreateInput } from './cost-weekly-by-resource-type-create.input';
import { CostWeeklyByResourceTypeUpdateInput } from './cost-weekly-by-resource-type-update.input';

@ArgsType()
export class UpsertOneCostWeeklyByResourceTypeArgs {

    @Field(() => CostWeeklyByResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByResourceTypeWhereUniqueInput)
    where!: CostWeeklyByResourceTypeWhereUniqueInput;

    @Field(() => CostWeeklyByResourceTypeCreateInput, {nullable:false})
    @Type(() => CostWeeklyByResourceTypeCreateInput)
    create!: CostWeeklyByResourceTypeCreateInput;

    @Field(() => CostWeeklyByResourceTypeUpdateInput, {nullable:false})
    @Type(() => CostWeeklyByResourceTypeUpdateInput)
    update!: CostWeeklyByResourceTypeUpdateInput;
}
