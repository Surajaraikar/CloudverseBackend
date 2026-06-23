import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostDailyInput } from './job-info-create-without-cost-daily.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostDailyInput } from './job-info-create-or-connect-without-cost-daily.input';
import { JobInfoUpsertWithoutCostDailyInput } from './job-info-upsert-without-cost-daily.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithoutCostDailyInput } from './job-info-update-without-cost-daily.input';

@InputType()
export class JobInfoUpdateOneRequiredWithoutCostDailyNestedInput {

    @Field(() => JobInfoCreateWithoutCostDailyInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostDailyInput)
    create?: JobInfoCreateWithoutCostDailyInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostDailyInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostDailyInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostDailyInput;

    @Field(() => JobInfoUpsertWithoutCostDailyInput, {nullable:true})
    @Type(() => JobInfoUpsertWithoutCostDailyInput)
    upsert?: JobInfoUpsertWithoutCostDailyInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutCostDailyInput, {nullable:true})
    @Type(() => JobInfoUpdateWithoutCostDailyInput)
    update?: JobInfoUpdateWithoutCostDailyInput;
}
