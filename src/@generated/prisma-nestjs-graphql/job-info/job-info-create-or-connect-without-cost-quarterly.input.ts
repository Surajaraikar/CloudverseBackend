import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostQuarterlyInput } from './job-info-create-without-cost-quarterly.input';

@InputType()
export class JobInfoCreateOrConnectWithoutCostQuarterlyInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutCostQuarterlyInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostQuarterlyInput)
    create!: JobInfoCreateWithoutCostQuarterlyInput;
}
