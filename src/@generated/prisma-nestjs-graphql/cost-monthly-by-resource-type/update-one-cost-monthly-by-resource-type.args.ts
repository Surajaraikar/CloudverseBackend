import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByResourceTypeUpdateInput } from './cost-monthly-by-resource-type-update.input';
import { Type } from 'class-transformer';
import { CostMonthlyByResourceTypeWhereUniqueInput } from './cost-monthly-by-resource-type-where-unique.input';

@ArgsType()
export class UpdateOneCostMonthlyByResourceTypeArgs {

    @Field(() => CostMonthlyByResourceTypeUpdateInput, {nullable:false})
    @Type(() => CostMonthlyByResourceTypeUpdateInput)
    data!: CostMonthlyByResourceTypeUpdateInput;

    @Field(() => CostMonthlyByResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByResourceTypeWhereUniqueInput)
    where!: CostMonthlyByResourceTypeWhereUniqueInput;
}
