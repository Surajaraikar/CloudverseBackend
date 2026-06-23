import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByDepartmentWhereUniqueInput } from './cost-weekly-by-department-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteOneCostWeeklyByDepartmentArgs {

    @Field(() => CostWeeklyByDepartmentWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByDepartmentWhereUniqueInput)
    where!: CostWeeklyByDepartmentWhereUniqueInput;
}
