import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByDepartmentCreateWithoutJobInfoInput } from './cost-weekly-by-department-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostWeeklyByDepartmentCreateOrConnectWithoutJobInfoInput } from './cost-weekly-by-department-create-or-connect-without-job-info.input';
import { CostWeeklyByDepartmentCreateManyJobInfoInputEnvelope } from './cost-weekly-by-department-create-many-job-info-input-envelope.input';
import { CostWeeklyByDepartmentWhereUniqueInput } from './cost-weekly-by-department-where-unique.input';

@InputType()
export class CostWeeklyByDepartmentUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [CostWeeklyByDepartmentCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByDepartmentCreateWithoutJobInfoInput)
    create?: Array<CostWeeklyByDepartmentCreateWithoutJobInfoInput>;

    @Field(() => [CostWeeklyByDepartmentCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByDepartmentCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostWeeklyByDepartmentCreateOrConnectWithoutJobInfoInput>;

    @Field(() => CostWeeklyByDepartmentCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostWeeklyByDepartmentCreateManyJobInfoInputEnvelope)
    createMany?: CostWeeklyByDepartmentCreateManyJobInfoInputEnvelope;

    @Field(() => [CostWeeklyByDepartmentWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyByDepartmentWhereUniqueInput)
    connect?: Array<CostWeeklyByDepartmentWhereUniqueInput>;
}
