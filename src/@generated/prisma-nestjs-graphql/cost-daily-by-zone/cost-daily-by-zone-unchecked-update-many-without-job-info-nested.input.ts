import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByZoneCreateWithoutJobInfoInput } from './cost-daily-by-zone-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostDailyByZoneCreateOrConnectWithoutJobInfoInput } from './cost-daily-by-zone-create-or-connect-without-job-info.input';
import { CostDailyByZoneUpsertWithWhereUniqueWithoutJobInfoInput } from './cost-daily-by-zone-upsert-with-where-unique-without-job-info.input';
import { CostDailyByZoneCreateManyJobInfoInputEnvelope } from './cost-daily-by-zone-create-many-job-info-input-envelope.input';
import { CostDailyByZoneWhereUniqueInput } from './cost-daily-by-zone-where-unique.input';
import { CostDailyByZoneUpdateWithWhereUniqueWithoutJobInfoInput } from './cost-daily-by-zone-update-with-where-unique-without-job-info.input';
import { CostDailyByZoneUpdateManyWithWhereWithoutJobInfoInput } from './cost-daily-by-zone-update-many-with-where-without-job-info.input';
import { CostDailyByZoneScalarWhereInput } from './cost-daily-by-zone-scalar-where.input';

@InputType()
export class CostDailyByZoneUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [CostDailyByZoneCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByZoneCreateWithoutJobInfoInput)
    create?: Array<CostDailyByZoneCreateWithoutJobInfoInput>;

    @Field(() => [CostDailyByZoneCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByZoneCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostDailyByZoneCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [CostDailyByZoneUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByZoneUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<CostDailyByZoneUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => CostDailyByZoneCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostDailyByZoneCreateManyJobInfoInputEnvelope)
    createMany?: CostDailyByZoneCreateManyJobInfoInputEnvelope;

    @Field(() => [CostDailyByZoneWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyByZoneWhereUniqueInput)
    set?: Array<CostDailyByZoneWhereUniqueInput>;

    @Field(() => [CostDailyByZoneWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyByZoneWhereUniqueInput)
    disconnect?: Array<CostDailyByZoneWhereUniqueInput>;

    @Field(() => [CostDailyByZoneWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyByZoneWhereUniqueInput)
    delete?: Array<CostDailyByZoneWhereUniqueInput>;

    @Field(() => [CostDailyByZoneWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyByZoneWhereUniqueInput)
    connect?: Array<CostDailyByZoneWhereUniqueInput>;

    @Field(() => [CostDailyByZoneUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByZoneUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<CostDailyByZoneUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [CostDailyByZoneUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByZoneUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<CostDailyByZoneUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [CostDailyByZoneScalarWhereInput], {nullable:true})
    @Type(() => CostDailyByZoneScalarWhereInput)
    deleteMany?: Array<CostDailyByZoneScalarWhereInput>;
}
