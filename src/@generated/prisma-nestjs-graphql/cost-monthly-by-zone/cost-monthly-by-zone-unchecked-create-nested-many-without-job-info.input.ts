import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByZoneCreateWithoutJobInfoInput } from './cost-monthly-by-zone-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostMonthlyByZoneCreateOrConnectWithoutJobInfoInput } from './cost-monthly-by-zone-create-or-connect-without-job-info.input';
import { CostMonthlyByZoneCreateManyJobInfoInputEnvelope } from './cost-monthly-by-zone-create-many-job-info-input-envelope.input';
import { CostMonthlyByZoneWhereUniqueInput } from './cost-monthly-by-zone-where-unique.input';

@InputType()
export class CostMonthlyByZoneUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [CostMonthlyByZoneCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByZoneCreateWithoutJobInfoInput)
    create?: Array<CostMonthlyByZoneCreateWithoutJobInfoInput>;

    @Field(() => [CostMonthlyByZoneCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostMonthlyByZoneCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostMonthlyByZoneCreateOrConnectWithoutJobInfoInput>;

    @Field(() => CostMonthlyByZoneCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostMonthlyByZoneCreateManyJobInfoInputEnvelope)
    createMany?: CostMonthlyByZoneCreateManyJobInfoInputEnvelope;

    @Field(() => [CostMonthlyByZoneWhereUniqueInput], {nullable:true})
    @Type(() => CostMonthlyByZoneWhereUniqueInput)
    connect?: Array<CostMonthlyByZoneWhereUniqueInput>;
}
