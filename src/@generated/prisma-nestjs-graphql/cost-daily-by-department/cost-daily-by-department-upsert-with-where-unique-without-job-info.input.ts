import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByDepartmentWhereUniqueInput } from './cost-daily-by-department-where-unique.input';
import { Type } from 'class-transformer';
import { CostDailyByDepartmentUpdateWithoutJobInfoInput } from './cost-daily-by-department-update-without-job-info.input';
import { CostDailyByDepartmentCreateWithoutJobInfoInput } from './cost-daily-by-department-create-without-job-info.input';

@InputType()
export class CostDailyByDepartmentUpsertWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostDailyByDepartmentWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByDepartmentWhereUniqueInput)
    where!: CostDailyByDepartmentWhereUniqueInput;

    @Field(() => CostDailyByDepartmentUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostDailyByDepartmentUpdateWithoutJobInfoInput)
    update!: CostDailyByDepartmentUpdateWithoutJobInfoInput;

    @Field(() => CostDailyByDepartmentCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostDailyByDepartmentCreateWithoutJobInfoInput)
    create!: CostDailyByDepartmentCreateWithoutJobInfoInput;
}
