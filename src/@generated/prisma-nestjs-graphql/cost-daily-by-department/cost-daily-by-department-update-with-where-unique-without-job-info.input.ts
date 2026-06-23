import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByDepartmentWhereUniqueInput } from './cost-daily-by-department-where-unique.input';
import { Type } from 'class-transformer';
import { CostDailyByDepartmentUpdateWithoutJobInfoInput } from './cost-daily-by-department-update-without-job-info.input';

@InputType()
export class CostDailyByDepartmentUpdateWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostDailyByDepartmentWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByDepartmentWhereUniqueInput)
    where!: CostDailyByDepartmentWhereUniqueInput;

    @Field(() => CostDailyByDepartmentUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostDailyByDepartmentUpdateWithoutJobInfoInput)
    data!: CostDailyByDepartmentUpdateWithoutJobInfoInput;
}
