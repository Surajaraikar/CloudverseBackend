import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByResourceTypeWhereUniqueInput } from '../cost-monthly-by-resource-type/cost-monthly-by-resource-type-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCostMonthlyByResourceTypeOrThrowArgs {

    @Field(() => CostMonthlyByResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByResourceTypeWhereUniqueInput)
    where!: CostMonthlyByResourceTypeWhereUniqueInput;
}
