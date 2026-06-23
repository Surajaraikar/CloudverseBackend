import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByResourceTypeWhereInput } from './cost-daily-by-resource-type-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCostDailyByResourceTypeArgs {

    @Field(() => CostDailyByResourceTypeWhereInput, {nullable:true})
    @Type(() => CostDailyByResourceTypeWhereInput)
    where?: CostDailyByResourceTypeWhereInput;
}
