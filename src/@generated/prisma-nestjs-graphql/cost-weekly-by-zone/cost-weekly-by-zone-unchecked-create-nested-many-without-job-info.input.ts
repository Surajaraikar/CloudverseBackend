import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByZoneCreateWithoutJobInfoInput } from './cost-weekly-by-zone-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostWeeklyByZoneCreateOrConnectWithoutJobInfoInput } from './cost-weekly-by-zone-create-or-connect-without-job-info.input';
import { CostWeeklyByZoneCreateManyJobInfoInputEnvelope } from './cost-weekly-by-zone-create-many-job-info-input-envelope.input';
import { CostWeeklyByZoneWhereUniqueInput } from './cost-weekly-by-zone-where-unique.input';

@InputType()
export class CostWeeklyByZoneUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [CostWeeklyByZoneCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByZoneCreateWithoutJobInfoInput)
    create?: Array<CostWeeklyByZoneCreateWithoutJobInfoInput>;

    @Field(() => [CostWeeklyByZoneCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByZoneCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostWeeklyByZoneCreateOrConnectWithoutJobInfoInput>;

    @Field(() => CostWeeklyByZoneCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostWeeklyByZoneCreateManyJobInfoInputEnvelope)
    createMany?: CostWeeklyByZoneCreateManyJobInfoInputEnvelope;

    @Field(() => [CostWeeklyByZoneWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyByZoneWhereUniqueInput)
    connect?: Array<CostWeeklyByZoneWhereUniqueInput>;
}
