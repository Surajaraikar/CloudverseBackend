import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByDepartmentWhereUniqueInput } from './cost-weekly-by-department-where-unique.input';
import { Type } from 'class-transformer';
import { CostWeeklyByDepartmentUpdateWithoutJobInfoInput } from './cost-weekly-by-department-update-without-job-info.input';
import { CostWeeklyByDepartmentCreateWithoutJobInfoInput } from './cost-weekly-by-department-create-without-job-info.input';

@InputType()
export class CostWeeklyByDepartmentUpsertWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostWeeklyByDepartmentWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByDepartmentWhereUniqueInput)
    where!: CostWeeklyByDepartmentWhereUniqueInput;

    @Field(() => CostWeeklyByDepartmentUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostWeeklyByDepartmentUpdateWithoutJobInfoInput)
    update!: CostWeeklyByDepartmentUpdateWithoutJobInfoInput;

    @Field(() => CostWeeklyByDepartmentCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostWeeklyByDepartmentCreateWithoutJobInfoInput)
    create!: CostWeeklyByDepartmentCreateWithoutJobInfoInput;
}
