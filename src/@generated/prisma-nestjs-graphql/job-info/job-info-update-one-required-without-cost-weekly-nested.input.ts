import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostWeeklyInput } from './job-info-create-without-cost-weekly.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostWeeklyInput } from './job-info-create-or-connect-without-cost-weekly.input';
import { JobInfoUpsertWithoutCostWeeklyInput } from './job-info-upsert-without-cost-weekly.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithoutCostWeeklyInput } from './job-info-update-without-cost-weekly.input';

@InputType()
export class JobInfoUpdateOneRequiredWithoutCostWeeklyNestedInput {

    @Field(() => JobInfoCreateWithoutCostWeeklyInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostWeeklyInput)
    create?: JobInfoCreateWithoutCostWeeklyInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostWeeklyInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostWeeklyInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostWeeklyInput;

    @Field(() => JobInfoUpsertWithoutCostWeeklyInput, {nullable:true})
    @Type(() => JobInfoUpsertWithoutCostWeeklyInput)
    upsert?: JobInfoUpsertWithoutCostWeeklyInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutCostWeeklyInput, {nullable:true})
    @Type(() => JobInfoUpdateWithoutCostWeeklyInput)
    update?: JobInfoUpdateWithoutCostWeeklyInput;
}
