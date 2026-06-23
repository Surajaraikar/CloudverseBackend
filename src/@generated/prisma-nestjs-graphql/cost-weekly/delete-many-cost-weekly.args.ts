import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyWhereInput } from './cost-weekly-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCostWeeklyArgs {

    @Field(() => CostWeeklyWhereInput, {nullable:true})
    @Type(() => CostWeeklyWhereInput)
    where?: CostWeeklyWhereInput;
}
