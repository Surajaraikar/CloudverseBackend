import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByZoneCreateWithoutJobInfoInput } from './cost-weekly-by-zone-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostWeeklyByZoneCreateOrConnectWithoutJobInfoInput } from './cost-weekly-by-zone-create-or-connect-without-job-info.input';
import { CostWeeklyByZoneUpsertWithWhereUniqueWithoutJobInfoInput } from './cost-weekly-by-zone-upsert-with-where-unique-without-job-info.input';
import { CostWeeklyByZoneCreateManyJobInfoInputEnvelope } from './cost-weekly-by-zone-create-many-job-info-input-envelope.input';
import { CostWeeklyByZoneWhereUniqueInput } from './cost-weekly-by-zone-where-unique.input';
import { CostWeeklyByZoneUpdateWithWhereUniqueWithoutJobInfoInput } from './cost-weekly-by-zone-update-with-where-unique-without-job-info.input';
import { CostWeeklyByZoneUpdateManyWithWhereWithoutJobInfoInput } from './cost-weekly-by-zone-update-many-with-where-without-job-info.input';
import { CostWeeklyByZoneScalarWhereInput } from './cost-weekly-by-zone-scalar-where.input';

@InputType()
export class CostWeeklyByZoneUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [CostWeeklyByZoneCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByZoneCreateWithoutJobInfoInput)
    create?: Array<CostWeeklyByZoneCreateWithoutJobInfoInput>;

    @Field(() => [CostWeeklyByZoneCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByZoneCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostWeeklyByZoneCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [CostWeeklyByZoneUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByZoneUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<CostWeeklyByZoneUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => CostWeeklyByZoneCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostWeeklyByZoneCreateManyJobInfoInputEnvelope)
    createMany?: CostWeeklyByZoneCreateManyJobInfoInputEnvelope;

    @Field(() => [CostWeeklyByZoneWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyByZoneWhereUniqueInput)
    set?: Array<CostWeeklyByZoneWhereUniqueInput>;

    @Field(() => [CostWeeklyByZoneWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyByZoneWhereUniqueInput)
    disconnect?: Array<CostWeeklyByZoneWhereUniqueInput>;

    @Field(() => [CostWeeklyByZoneWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyByZoneWhereUniqueInput)
    delete?: Array<CostWeeklyByZoneWhereUniqueInput>;

    @Field(() => [CostWeeklyByZoneWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyByZoneWhereUniqueInput)
    connect?: Array<CostWeeklyByZoneWhereUniqueInput>;

    @Field(() => [CostWeeklyByZoneUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByZoneUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<CostWeeklyByZoneUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [CostWeeklyByZoneUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByZoneUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<CostWeeklyByZoneUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [CostWeeklyByZoneScalarWhereInput], {nullable:true})
    @Type(() => CostWeeklyByZoneScalarWhereInput)
    deleteMany?: Array<CostWeeklyByZoneScalarWhereInput>;
}
