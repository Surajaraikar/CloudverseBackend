import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByDepartmentWhereUniqueInput } from './cost-weekly-by-department-where-unique.input';
import { Type } from 'class-transformer';
import { CostWeeklyByDepartmentCreateWithoutJobInfoInput } from './cost-weekly-by-department-create-without-job-info.input';

@InputType()
export class CostWeeklyByDepartmentCreateOrConnectWithoutJobInfoInput {

    @Field(() => CostWeeklyByDepartmentWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByDepartmentWhereUniqueInput)
    where!: CostWeeklyByDepartmentWhereUniqueInput;

    @Field(() => CostWeeklyByDepartmentCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostWeeklyByDepartmentCreateWithoutJobInfoInput)
    create!: CostWeeklyByDepartmentCreateWithoutJobInfoInput;
}
