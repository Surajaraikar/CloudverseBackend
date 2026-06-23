import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostQuarterlyInput } from './job-info-create-without-cost-quarterly.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostQuarterlyInput } from './job-info-create-or-connect-without-cost-quarterly.input';
import { JobInfoUpsertWithoutCostQuarterlyInput } from './job-info-upsert-without-cost-quarterly.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithoutCostQuarterlyInput } from './job-info-update-without-cost-quarterly.input';

@InputType()
export class JobInfoUpdateOneRequiredWithoutCostQuarterlyNestedInput {

    @Field(() => JobInfoCreateWithoutCostQuarterlyInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostQuarterlyInput)
    create?: JobInfoCreateWithoutCostQuarterlyInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostQuarterlyInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostQuarterlyInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostQuarterlyInput;

    @Field(() => JobInfoUpsertWithoutCostQuarterlyInput, {nullable:true})
    @Type(() => JobInfoUpsertWithoutCostQuarterlyInput)
    upsert?: JobInfoUpsertWithoutCostQuarterlyInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutCostQuarterlyInput, {nullable:true})
    @Type(() => JobInfoUpdateWithoutCostQuarterlyInput)
    update?: JobInfoUpdateWithoutCostQuarterlyInput;
}
