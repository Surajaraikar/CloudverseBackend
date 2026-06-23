import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByResourceTypeCreateWithoutJobInfoInput } from './cost-daily-by-resource-type-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostDailyByResourceTypeCreateOrConnectWithoutJobInfoInput } from './cost-daily-by-resource-type-create-or-connect-without-job-info.input';
import { CostDailyByResourceTypeCreateManyJobInfoInputEnvelope } from './cost-daily-by-resource-type-create-many-job-info-input-envelope.input';
import { CostDailyByResourceTypeWhereUniqueInput } from './cost-daily-by-resource-type-where-unique.input';

@InputType()
export class CostDailyByResourceTypeUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [CostDailyByResourceTypeCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByResourceTypeCreateWithoutJobInfoInput)
    create?: Array<CostDailyByResourceTypeCreateWithoutJobInfoInput>;

    @Field(() => [CostDailyByResourceTypeCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyByResourceTypeCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostDailyByResourceTypeCreateOrConnectWithoutJobInfoInput>;

    @Field(() => CostDailyByResourceTypeCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostDailyByResourceTypeCreateManyJobInfoInputEnvelope)
    createMany?: CostDailyByResourceTypeCreateManyJobInfoInputEnvelope;

    @Field(() => [CostDailyByResourceTypeWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyByResourceTypeWhereUniqueInput)
    connect?: Array<CostDailyByResourceTypeWhereUniqueInput>;
}
