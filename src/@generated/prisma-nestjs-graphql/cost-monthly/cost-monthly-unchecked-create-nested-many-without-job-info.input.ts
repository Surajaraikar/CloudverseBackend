import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyCreateWithoutJobInfoInput } from './cost-monthly-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostMonthlyCreateOrConnectWithoutJobInfoInput } from './cost-monthly-create-or-connect-without-job-info.input';
import { CostMonthlyCreateManyJobInfoInputEnvelope } from './cost-monthly-create-many-job-info-input-envelope.input';
import { CostMonthlyWhereUniqueInput } from './cost-monthly-where-unique.input';

@InputType()
export class CostMonthlyUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [CostMonthlyCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyCreateWithoutJobInfoInput)
    create?: Array<CostMonthlyCreateWithoutJobInfoInput>;

    @Field(() => [CostMonthlyCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostMonthlyCreateOrConnectWithoutJobInfoInput>;

    @Field(() => CostMonthlyCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostMonthlyCreateManyJobInfoInputEnvelope)
    createMany?: CostMonthlyCreateManyJobInfoInputEnvelope;

    @Field(() => [CostMonthlyWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyWhereUniqueInput)
    connect?: Array<CostMonthlyWhereUniqueInput>;
}
