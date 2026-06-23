import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByDepartmentUpdateInput } from './cost-weekly-by-department-update.input';
import { Type } from 'class-transformer';
import { CostWeeklyByDepartmentWhereUniqueInput } from './cost-weekly-by-department-where-unique.input';

@ArgsType()
export class UpdateOneCostWeeklyByDepartmentArgs {

    @Field(() => CostWeeklyByDepartmentUpdateInput, {nullable:false})
    @Type(() => CostWeeklyByDepartmentUpdateInput)
    data!: CostWeeklyByDepartmentUpdateInput;

    @Field(() => CostWeeklyByDepartmentWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByDepartmentWhereUniqueInput)
    where!: CostWeeklyByDepartmentWhereUniqueInput;
}
