import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyCreateWithoutJobInfoInput } from './cost-daily-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostDailyCreateOrConnectWithoutJobInfoInput } from './cost-daily-create-or-connect-without-job-info.input';
import { CostDailyCreateManyJobInfoInputEnvelope } from './cost-daily-create-many-job-info-input-envelope.input';
import { CostDailyWhereUniqueInput } from './cost-daily-where-unique.input';

@InputType()
export class CostDailyUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [CostDailyCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyCreateWithoutJobInfoInput)
    create?: Array<CostDailyCreateWithoutJobInfoInput>;

    @Field(() => [CostDailyCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostDailyCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostDailyCreateOrConnectWithoutJobInfoInput>;

    @Field(() => CostDailyCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostDailyCreateManyJobInfoInputEnvelope)
    createMany?: CostDailyCreateManyJobInfoInputEnvelope;

    @Field(() => [CostDailyWhereUniqueInput], {nullable:true})
    @Type(() => CostDailyWhereUniqueInput)
    connect?: Array<CostDailyWhereUniqueInput>;
}
