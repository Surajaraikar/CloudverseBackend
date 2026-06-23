import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByDepartmentWhereUniqueInput } from './cost-daily-by-department-where-unique.input';
import { Type } from 'class-transformer';
import { CostDailyByDepartmentCreateWithoutJobInfoInput } from './cost-daily-by-department-create-without-job-info.input';

@InputType()
export class CostDailyByDepartmentCreateOrConnectWithoutJobInfoInput {

    @Field(() => CostDailyByDepartmentWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByDepartmentWhereUniqueInput)
    where!: CostDailyByDepartmentWhereUniqueInput;

    @Field(() => CostDailyByDepartmentCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostDailyByDepartmentCreateWithoutJobInfoInput)
    create!: CostDailyByDepartmentCreateWithoutJobInfoInput;
}
