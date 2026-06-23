import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByResourceTypeWhereUniqueInput } from './cost-monthly-by-resource-type-where-unique.input';
import { Type } from 'class-transformer';
import { CostMonthlyByResourceTypeCreateInput } from './cost-monthly-by-resource-type-create.input';
import { CostMonthlyByResourceTypeUpdateInput } from './cost-monthly-by-resource-type-update.input';

@ArgsType()
export class UpsertOneCostMonthlyByResourceTypeArgs {

    @Field(() => CostMonthlyByResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByResourceTypeWhereUniqueInput)
    where!: CostMonthlyByResourceTypeWhereUniqueInput;

    @Field(() => CostMonthlyByResourceTypeCreateInput, {nullable:false})
    @Type(() => CostMonthlyByResourceTypeCreateInput)
    create!: CostMonthlyByResourceTypeCreateInput;

    @Field(() => CostMonthlyByResourceTypeUpdateInput, {nullable:false})
    @Type(() => CostMonthlyByResourceTypeUpdateInput)
    update!: CostMonthlyByResourceTypeUpdateInput;
}
