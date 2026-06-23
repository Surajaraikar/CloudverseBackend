import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByDepartmentWhereUniqueInput } from './cost-weekly-by-department-where-unique.input';
import { Type } from 'class-transformer';
import { CostWeeklyByDepartmentUpdateWithoutJobInfoInput } from './cost-weekly-by-department-update-without-job-info.input';

@InputType()
export class CostWeeklyByDepartmentUpdateWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostWeeklyByDepartmentWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByDepartmentWhereUniqueInput)
    where!: CostWeeklyByDepartmentWhereUniqueInput;

    @Field(() => CostWeeklyByDepartmentUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostWeeklyByDepartmentUpdateWithoutJobInfoInput)
    data!: CostWeeklyByDepartmentUpdateWithoutJobInfoInput;
}
