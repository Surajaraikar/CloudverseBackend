import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByZoneCreateWithoutJobInfoInput } from './cost-daily-by-zone-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostDailyByZoneCreateOrConnectWithoutJobInfoInput } from './cost-daily-by-zone-create-or-connect-without-job-info.input';
import { CostDailyByZoneCreateManyJobInfoInputEnvelope } from './cost-daily-by-zone-create-many-job-info-input-envelope.input';
import { CostDailyByZoneWhereUniqueInput } from './cost-daily-by-zone-where-unique.input';

@InputType()
export class CostDailyByZoneUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [CostDailyByZoneCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByZoneCreateWithoutJobInfoInput)
    create?: Array<CostDailyByZoneCreateWithoutJobInfoInput>;

    @Field(() => [CostDailyByZoneCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByZoneCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostDailyByZoneCreateOrConnectWithoutJobInfoInput>;

    @Field(() => CostDailyByZoneCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostDailyByZoneCreateManyJobInfoInputEnvelope)
    createMany?: CostDailyByZoneCreateManyJobInfoInputEnvelope;

    @Field(() => [CostDailyByZoneWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyByZoneWhereUniqueInput)
    connect?: Array<CostDailyByZoneWhereUniqueInput>;
}
