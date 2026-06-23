import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByResourceTypeWhereUniqueInput } from '../cost-daily-by-resource-type/cost-daily-by-resource-type-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCostDailyByResourceTypeOrThrowArgs {

    @Field(() => CostDailyByResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByResourceTypeWhereUniqueInput)
    where!: CostDailyByResourceTypeWhereUniqueInput;
}
