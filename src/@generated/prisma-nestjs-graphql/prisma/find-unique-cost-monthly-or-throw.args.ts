import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyWhereUniqueInput } from '../cost-monthly/cost-monthly-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCostMonthlyOrThrowArgs {

    @Field(() => CostMonthlyWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyWhereUniqueInput)
    where!: CostMonthlyWhereUniqueInput;
}
