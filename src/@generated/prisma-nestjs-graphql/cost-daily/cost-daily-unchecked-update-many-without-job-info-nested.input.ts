import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyCreateWithoutJobInfoInput } from './cost-daily-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostDailyCreateOrConnectWithoutJobInfoInput } from './cost-daily-create-or-connect-without-job-info.input';
import { CostDailyUpsertWithWhereUniqueWithoutJobInfoInput } from './cost-daily-upsert-with-where-unique-without-job-info.input';
import { CostDailyCreateManyJobInfoInputEnvelope } from './cost-daily-create-many-job-info-input-envelope.input';
import { CostDailyWhereUniqueInput } from './cost-daily-where-unique.input';
import { CostDailyUpdateWithWhereUniqueWithoutJobInfoInput } from './cost-daily-update-with-where-unique-without-job-info.input';
import { CostDailyUpdateManyWithWhereWithoutJobInfoInput } from './cost-daily-update-many-with-where-without-job-info.input';
import { CostDailyScalarWhereInput } from './cost-daily-scalar-where.input';

@InputType()
export class CostDailyUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [CostDailyCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyCreateWithoutJobInfoInput)
    create?: Array<CostDailyCreateWithoutJobInfoInput>;

    @Field(() => [CostDailyCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostDailyCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [CostDailyUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<CostDailyUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => CostDailyCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostDailyCreateManyJobInfoInputEnvelope)
    createMany?: CostDailyCreateManyJobInfoInputEnvelope;

    @Field(() => [CostDailyWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyWhereUniqueInput)
    set?: Array<CostDailyWhereUniqueInput>;

    @Field(() => [CostDailyWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyWhereUniqueInput)
    disconnect?: Array<CostDailyWhereUniqueInput>;

    @Field(() => [CostDailyWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyWhereUniqueInput)
    delete?: Array<CostDailyWhereUniqueInput>;

    @Field(() => [CostDailyWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyWhereUniqueInput)
    connect?: Array<CostDailyWhereUniqueInput>;

    @Field(() => [CostDailyUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<CostDailyUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [CostDailyUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<CostDailyUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [CostDailyScalarWhereInput], {nullable:true})
    @Type(() => CostDailyScalarWhereInput)
    deleteMany?: Array<CostDailyScalarWhereInput>;
}
