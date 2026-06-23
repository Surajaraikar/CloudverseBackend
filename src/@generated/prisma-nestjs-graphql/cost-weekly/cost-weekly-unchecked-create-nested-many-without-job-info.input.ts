import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyCreateWithoutJobInfoInput } from './cost-weekly-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostWeeklyCreateOrConnectWithoutJobInfoInput } from './cost-weekly-create-or-connect-without-job-info.input';
import { CostWeeklyCreateManyJobInfoInputEnvelope } from './cost-weekly-create-many-job-info-input-envelope.input';
import { CostWeeklyWhereUniqueInput } from './cost-weekly-where-unique.input';

@InputType()
export class CostWeeklyUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [CostWeeklyCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyCreateWithoutJobInfoInput)
    create?: Array<CostWeeklyCreateWithoutJobInfoInput>;

    @Field(() => [CostWeeklyCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostWeeklyCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostWeeklyCreateOrConnectWithoutJobInfoInput>;

    @Field(() => CostWeeklyCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostWeeklyCreateManyJobInfoInputEnvelope)
    createMany?: CostWeeklyCreateManyJobInfoInputEnvelope;

    @Field(() => [CostWeeklyWhereUniqueInput], {nullable:true})
    @Type(() => CostWeeklyWhereUniqueInput)
    connect?: Array<CostWeeklyWhereUniqueInput>;
}
