import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostMonthlyByResourceTypeInput } from './job-info-create-without-cost-monthly-by-resource-type.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostMonthlyByResourceTypeInput } from './job-info-create-or-connect-without-cost-monthly-by-resource-type.input';
import { JobInfoUpsertWithoutCostMonthlyByResourceTypeInput } from './job-info-upsert-without-cost-monthly-by-resource-type.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithoutCostMonthlyByResourceTypeInput } from './job-info-update-without-cost-monthly-by-resource-type.input';

@InputType()
export class JobInfoUpdateOneRequiredWithoutCostMonthlyByResourceTypeNestedInput {

    @Field(() => JobInfoCreateWithoutCostMonthlyByResourceTypeInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostMonthlyByResourceTypeInput)
    create?: JobInfoCreateWithoutCostMonthlyByResourceTypeInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostMonthlyByResourceTypeInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostMonthlyByResourceTypeInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostMonthlyByResourceTypeInput;

    @Field(() => JobInfoUpsertWithoutCostMonthlyByResourceTypeInput, {nullable:true})
    @Type(() => JobInfoUpsertWithoutCostMonthlyByResourceTypeInput)
    upsert?: JobInfoUpsertWithoutCostMonthlyByResourceTypeInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutCostMonthlyByResourceTypeInput, {nullable:true})
    @Type(() => JobInfoUpdateWithoutCostMonthlyByResourceTypeInput)
    update?: JobInfoUpdateWithoutCostMonthlyByResourceTypeInput;
}
