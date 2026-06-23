import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByResourceTypeWhereInput } from './cost-monthly-by-resource-type-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCostMonthlyByResourceTypeArgs {

    @Field(() => CostMonthlyByResourceTypeWhereInput, {nullable:true})
    @Type(() => CostMonthlyByResourceTypeWhereInput)
    where?: CostMonthlyByResourceTypeWhereInput;
}
