import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByResourceTypeUpdateInput } from './cost-weekly-by-resource-type-update.input';
import { Type } from 'class-transformer';
import { CostWeeklyByResourceTypeWhereUniqueInput } from './cost-weekly-by-resource-type-where-unique.input';

@ArgsType()
export class UpdateOneCostWeeklyByResourceTypeArgs {

    @Field(() => CostWeeklyByResourceTypeUpdateInput, {nullable:false})
    @Type(() => CostWeeklyByResourceTypeUpdateInput)
    data!: CostWeeklyByResourceTypeUpdateInput;

    @Field(() => CostWeeklyByResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByResourceTypeWhereUniqueInput)
    where!: CostWeeklyByResourceTypeWhereUniqueInput;
}
