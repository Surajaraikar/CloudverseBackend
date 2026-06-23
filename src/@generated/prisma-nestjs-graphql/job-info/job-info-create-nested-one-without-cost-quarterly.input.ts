import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostQuarterlyInput } from './job-info-create-without-cost-quarterly.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostQuarterlyInput } from './job-info-create-or-connect-without-cost-quarterly.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutCostQuarterlyInput {

    @Field(() => JobInfoCreateWithoutCostQuarterlyInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostQuarterlyInput)
    create?: JobInfoCreateWithoutCostQuarterlyInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostQuarterlyInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostQuarterlyInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostQuarterlyInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
