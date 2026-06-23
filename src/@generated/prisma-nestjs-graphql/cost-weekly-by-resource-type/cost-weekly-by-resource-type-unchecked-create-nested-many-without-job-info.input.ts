import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByResourceTypeCreateWithoutJobInfoInput } from './cost-weekly-by-resource-type-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostWeeklyByResourceTypeCreateOrConnectWithoutJobInfoInput } from './cost-weekly-by-resource-type-create-or-connect-without-job-info.input';
import { CostWeeklyByResourceTypeCreateManyJobInfoInputEnvelope } from './cost-weekly-by-resource-type-create-many-job-info-input-envelope.input';
import { CostWeeklyByResourceTypeWhereUniqueInput } from './cost-weekly-by-resource-type-where-unique.input';

@InputType()
export class CostWeeklyByResourceTypeUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [CostWeeklyByResourceTypeCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByResourceTypeCreateWithoutJobInfoInput)
    create?: Array<CostWeeklyByResourceTypeCreateWithoutJobInfoInput>;

    @Field(() => [CostWeeklyByResourceTypeCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyByResourceTypeCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostWeeklyByResourceTypeCreateOrConnectWithoutJobInfoInput>;

    @Field(() => CostWeeklyByResourceTypeCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostWeeklyByResourceTypeCreateManyJobInfoInputEnvelope)
    createMany?: CostWeeklyByResourceTypeCreateManyJobInfoInputEnvelope;

    @Field(() => [CostWeeklyByResourceTypeWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyByResourceTypeWhereUniqueInput)
    connect?: Array<CostWeeklyByResourceTypeWhereUniqueInput>;
}
