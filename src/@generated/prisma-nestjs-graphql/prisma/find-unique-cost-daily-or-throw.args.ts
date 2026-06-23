import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyWhereUniqueInput } from '../cost-daily/cost-daily-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCostDailyOrThrowArgs {

    @Field(() => CostDailyWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyWhereUniqueInput)
    where!: CostDailyWhereUniqueInput;
}
