import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByResourceTypeWhereInput } from './cost-weekly-by-resource-type-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCostWeeklyByResourceTypeArgs {

    @Field(() => CostWeeklyByResourceTypeWhereInput, {nullable:true})
    @Type(() => CostWeeklyByResourceTypeWhereInput)
    where?: CostWeeklyByResourceTypeWhereInput;
}
