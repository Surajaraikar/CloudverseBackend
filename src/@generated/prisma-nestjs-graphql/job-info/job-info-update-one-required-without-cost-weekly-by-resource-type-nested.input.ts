import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostWeeklyByResourceTypeInput } from './job-info-create-without-cost-weekly-by-resource-type.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostWeeklyByResourceTypeInput } from './job-info-create-or-connect-without-cost-weekly-by-resource-type.input';
import { JobInfoUpsertWithoutCostWeeklyByResourceTypeInput } from './job-info-upsert-without-cost-weekly-by-resource-type.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithoutCostWeeklyByResourceTypeInput } from './job-info-update-without-cost-weekly-by-resource-type.input';

@InputType()
export class JobInfoUpdateOneRequiredWithoutCostWeeklyByResourceTypeNestedInput {

    @Field(() => JobInfoCreateWithoutCostWeeklyByResourceTypeInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostWeeklyByResourceTypeInput)
    create?: JobInfoCreateWithoutCostWeeklyByResourceTypeInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostWeeklyByResourceTypeInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostWeeklyByResourceTypeInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostWeeklyByResourceTypeInput;

    @Field(() => JobInfoUpsertWithoutCostWeeklyByResourceTypeInput, {nullable:true})
    @Type(() => JobInfoUpsertWithoutCostWeeklyByResourceTypeInput)
    upsert?: JobInfoUpsertWithoutCostWeeklyByResourceTypeInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutCostWeeklyByResourceTypeInput, {nullable:true})
    @Type(() => JobInfoUpdateWithoutCostWeeklyByResourceTypeInput)
    update?: JobInfoUpdateWithoutCostWeeklyByResourceTypeInput;
}
