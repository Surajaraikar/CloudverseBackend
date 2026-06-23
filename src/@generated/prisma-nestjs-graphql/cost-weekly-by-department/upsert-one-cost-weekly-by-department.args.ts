import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByDepartmentWhereUniqueInput } from './cost-weekly-by-department-where-unique.input';
import { Type } from 'class-transformer';
import { CostWeeklyByDepartmentCreateInput } from './cost-weekly-by-department-create.input';
import { CostWeeklyByDepartmentUpdateInput } from './cost-weekly-by-department-update.input';

@ArgsType()
export class UpsertOneCostWeeklyByDepartmentArgs {

    @Field(() => CostWeeklyByDepartmentWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByDepartmentWhereUniqueInput)
    where!: CostWeeklyByDepartmentWhereUniqueInput;

    @Field(() => CostWeeklyByDepartmentCreateInput, {nullable:false})
    @Type(() => CostWeeklyByDepartmentCreateInput)
    create!: CostWeeklyByDepartmentCreateInput;

    @Field(() => CostWeeklyByDepartmentUpdateInput, {nullable:false})
    @Type(() => CostWeeklyByDepartmentUpdateInput)
    update!: CostWeeklyByDepartmentUpdateInput;
}
