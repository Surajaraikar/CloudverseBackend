import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostMonthlyInput } from './job-info-create-without-cost-monthly.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostMonthlyInput } from './job-info-create-or-connect-without-cost-monthly.input';
import { JobInfoUpsertWithoutCostMonthlyInput } from './job-info-upsert-without-cost-monthly.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithoutCostMonthlyInput } from './job-info-update-without-cost-monthly.input';

@InputType()
export class JobInfoUpdateOneRequiredWithoutCostMonthlyNestedInput {

    @Field(() => JobInfoCreateWithoutCostMonthlyInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostMonthlyInput)
    create?: JobInfoCreateWithoutCostMonthlyInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostMonthlyInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostMonthlyInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostMonthlyInput;

    @Field(() => JobInfoUpsertWithoutCostMonthlyInput, {nullable:true})
    @Type(() => JobInfoUpsertWithoutCostMonthlyInput)
    upsert?: JobInfoUpsertWithoutCostMonthlyInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutCostMonthlyInput, {nullable:true})
    @Type(() => JobInfoUpdateWithoutCostMonthlyInput)
    update?: JobInfoUpdateWithoutCostMonthlyInput;
}
