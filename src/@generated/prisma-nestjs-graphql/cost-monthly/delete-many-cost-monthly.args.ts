import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyWhereInput } from './cost-monthly-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCostMonthlyArgs {

    @Field(() => CostMonthlyWhereInput, {nullable:true})
    @Type(() => CostMonthlyWhereInput)
    where?: CostMonthlyWhereInput;
}
