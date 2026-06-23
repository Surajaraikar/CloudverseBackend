import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyWhereInput } from './cost-daily-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCostDailyArgs {

    @Field(() => CostDailyWhereInput, {nullable:true})
    @Type(() => CostDailyWhereInput)
    where?: CostDailyWhereInput;
}
