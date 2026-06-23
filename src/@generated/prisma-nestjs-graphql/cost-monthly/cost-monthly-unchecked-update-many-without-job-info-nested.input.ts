import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyCreateWithoutJobInfoInput } from './cost-monthly-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostMonthlyCreateOrConnectWithoutJobInfoInput } from './cost-monthly-create-or-connect-without-job-info.input';
import { CostMonthlyUpsertWithWhereUniqueWithoutJobInfoInput } from './cost-monthly-upsert-with-where-unique-without-job-info.input';
import { CostMonthlyCreateManyJobInfoInputEnvelope } from './cost-monthly-create-many-job-info-input-envelope.input';
import { CostMonthlyWhereUniqueInput } from './cost-monthly-where-unique.input';
import { CostMonthlyUpdateWithWhereUniqueWithoutJobInfoInput } from './cost-monthly-update-with-where-unique-without-job-info.input';
import { CostMonthlyUpdateManyWithWhereWithoutJobInfoInput } from './cost-monthly-update-many-with-where-without-job-info.input';
import { CostMonthlyScalarWhereInput } from './cost-monthly-scalar-where.input';

@InputType()
export class CostMonthlyUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [CostMonthlyCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyCreateWithoutJobInfoInput)
    create?: Array<CostMonthlyCreateWithoutJobInfoInput>;

    @Field(() => [CostMonthlyCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostMonthlyCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [CostMonthlyUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<CostMonthlyUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => CostMonthlyCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostMonthlyCreateManyJobInfoInputEnvelope)
    createMany?: CostMonthlyCreateManyJobInfoInputEnvelope;

    @Field(() => [CostMonthlyWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyWhereUniqueInput)
    set?: Array<CostMonthlyWhereUniqueInput>;

    @Field(() => [CostMonthlyWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyWhereUniqueInput)
    disconnect?: Array<CostMonthlyWhereUniqueInput>;

    @Field(() => [CostMonthlyWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyWhereUniqueInput)
    delete?: Array<CostMonthlyWhereUniqueInput>;

    @Field(() => [CostMonthlyWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyWhereUniqueInput)
    connect?: Array<CostMonthlyWhereUniqueInput>;

    @Field(() => [CostMonthlyUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<CostMonthlyUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [CostMonthlyUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<CostMonthlyUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [CostMonthlyScalarWhereInput], {nullable:true})
    @Type(() => CostMonthlyScalarWhereInput)
    deleteMany?: Array<CostMonthlyScalarWhereInput>;
}
