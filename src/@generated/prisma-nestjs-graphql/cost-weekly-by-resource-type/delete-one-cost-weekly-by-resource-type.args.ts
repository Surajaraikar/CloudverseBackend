import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByResourceTypeWhereUniqueInput } from './cost-weekly-by-resource-type-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteOneCostWeeklyByResourceTypeArgs {

    @Field(() => CostWeeklyByResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByResourceTypeWhereUniqueInput)
    where!: CostWeeklyByResourceTypeWhereUniqueInput;
}
