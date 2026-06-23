import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyWhereUniqueInput } from './cost-weekly-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteOneCostWeeklyArgs {

    @Field(() => CostWeeklyWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyWhereUniqueInput)
    where!: CostWeeklyWhereUniqueInput;
}
