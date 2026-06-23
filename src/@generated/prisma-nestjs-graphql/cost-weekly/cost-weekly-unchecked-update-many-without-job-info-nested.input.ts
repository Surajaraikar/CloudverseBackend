import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyCreateWithoutJobInfoInput } from './cost-weekly-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostWeeklyCreateOrConnectWithoutJobInfoInput } from './cost-weekly-create-or-connect-without-job-info.input';
import { CostWeeklyUpsertWithWhereUniqueWithoutJobInfoInput } from './cost-weekly-upsert-with-where-unique-without-job-info.input';
import { CostWeeklyCreateManyJobInfoInputEnvelope } from './cost-weekly-create-many-job-info-input-envelope.input';
import { CostWeeklyWhereUniqueInput } from './cost-weekly-where-unique.input';
import { CostWeeklyUpdateWithWhereUniqueWithoutJobInfoInput } from './cost-weekly-update-with-where-unique-without-job-info.input';
import { CostWeeklyUpdateManyWithWhereWithoutJobInfoInput } from './cost-weekly-update-many-with-where-without-job-info.input';
import { CostWeeklyScalarWhereInput } from './cost-weekly-scalar-where.input';

@InputType()
export class CostWeeklyUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [CostWeeklyCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyCreateWithoutJobInfoInput)
    create?: Array<CostWeeklyCreateWithoutJobInfoInput>;

    @Field(() => [CostWeeklyCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostWeeklyCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [CostWeeklyUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<CostWeeklyUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => CostWeeklyCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostWeeklyCreateManyJobInfoInputEnvelope)
    createMany?: CostWeeklyCreateManyJobInfoInputEnvelope;

    @Field(() => [CostWeeklyWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyWhereUniqueInput)
    set?: Array<CostWeeklyWhereUniqueInput>;

    @Field(() => [CostWeeklyWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyWhereUniqueInput)
    disconnect?: Array<CostWeeklyWhereUniqueInput>;

    @Field(() => [CostWeeklyWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyWhereUniqueInput)
    delete?: Array<CostWeeklyWhereUniqueInput>;

    @Field(() => [CostWeeklyWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyWhereUniqueInput)
    connect?: Array<CostWeeklyWhereUniqueInput>;

    @Field(() => [CostWeeklyUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<CostWeeklyUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [CostWeeklyUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<CostWeeklyUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [CostWeeklyScalarWhereInput], {nullable:true})
    @Type(() => CostWeeklyScalarWhereInput)
    deleteMany?: Array<CostWeeklyScalarWhereInput>;
}
