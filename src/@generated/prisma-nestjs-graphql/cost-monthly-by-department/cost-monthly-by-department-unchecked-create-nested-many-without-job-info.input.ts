import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByDepartmentCreateWithoutJobInfoInput } from './cost-monthly-by-department-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostMonthlyByDepartmentCreateOrConnectWithoutJobInfoInput } from './cost-monthly-by-department-create-or-connect-without-job-info.input';
import { CostMonthlyByDepartmentCreateManyJobInfoInputEnvelope } from './cost-monthly-by-department-create-many-job-info-input-envelope.input';
import { CostMonthlyByDepartmentWhereUniqueInput } from './cost-monthly-by-department-where-unique.input';

@InputType()
export class CostMonthlyByDepartmentUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [CostMonthlyByDepartmentCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByDepartmentCreateWithoutJobInfoInput)
    create?: Array<CostMonthlyByDepartmentCreateWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByDepartmentCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByDepartmentCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostMonthlyByDepartmentCreateOrConnectWithoutJobInfoInput>;

    @Field(() => CostMonthlyByDepartmentCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostMonthlyByDepartmentCreateManyJobInfoInputEnvelope)
    createMany?: CostMonthlyByDepartmentCreateManyJobInfoInputEnvelope;

    @Field(() => [CostMonthlyByDepartmentWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByDepartmentWhereUniqueInput)
    connect?: Array<CostMonthlyByDepartmentWhereUniqueInput>;
}
