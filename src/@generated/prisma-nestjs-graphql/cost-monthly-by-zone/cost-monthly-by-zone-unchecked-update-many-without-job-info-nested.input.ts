import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByZoneCreateWithoutJobInfoInput } from './cost-monthly-by-zone-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostMonthlyByZoneCreateOrConnectWithoutJobInfoInput } from './cost-monthly-by-zone-create-or-connect-without-job-info.input';
import { CostMonthlyByZoneUpsertWithWhereUniqueWithoutJobInfoInput } from './cost-monthly-by-zone-upsert-with-where-unique-without-job-info.input';
import { CostMonthlyByZoneCreateManyJobInfoInputEnvelope } from './cost-monthly-by-zone-create-many-job-info-input-envelope.input';
import { CostMonthlyByZoneWhereUniqueInput } from './cost-monthly-by-zone-where-unique.input';
import { CostMonthlyByZoneUpdateWithWhereUniqueWithoutJobInfoInput } from './cost-monthly-by-zone-update-with-where-unique-without-job-info.input';
import { CostMonthlyByZoneUpdateManyWithWhereWithoutJobInfoInput } from './cost-monthly-by-zone-update-many-with-where-without-job-info.input';
import { CostMonthlyByZoneScalarWhereInput } from './cost-monthly-by-zone-scalar-where.input';

@InputType()
export class CostMonthlyByZoneUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [CostMonthlyByZoneCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByZoneCreateWithoutJobInfoInput)
    create?: Array<CostMonthlyByZoneCreateWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByZoneCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByZoneCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostMonthlyByZoneCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByZoneUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByZoneUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<CostMonthlyByZoneUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => CostMonthlyByZoneCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostMonthlyByZoneCreateManyJobInfoInputEnvelope)
    createMany?: CostMonthlyByZoneCreateManyJobInfoInputEnvelope;

    @Field(() => [CostMonthlyByZoneWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByZoneWhereUniqueInput)
    set?: Array<CostMonthlyByZoneWhereUniqueInput>;

    @Field(() => [CostMonthlyByZoneWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByZoneWhereUniqueInput)
    disconnect?: Array<CostMonthlyByZoneWhereUniqueInput>;

    @Field(() => [CostMonthlyByZoneWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByZoneWhereUniqueInput)
    delete?: Array<CostMonthlyByZoneWhereUniqueInput>;

    @Field(() => [CostMonthlyByZoneWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByZoneWhereUniqueInput)
    connect?: Array<CostMonthlyByZoneWhereUniqueInput>;

    @Field(() => [CostMonthlyByZoneUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByZoneUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<CostMonthlyByZoneUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByZoneUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByZoneUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<CostMonthlyByZoneUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByZoneScalarWhereInput], {nullable:true})
    @Type(() => CostMonthlyByZoneScalarWhereInput)
    deleteMany?: Array<CostMonthlyByZoneScalarWhereInput>;
}
