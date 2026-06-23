import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutCostQuarterlyInput } from './job-info-update-without-cost-quarterly.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostQuarterlyInput } from './job-info-create-without-cost-quarterly.input';

@InputType()
export class JobInfoUpsertWithoutCostQuarterlyInput {

    @Field(() => JobInfoUpdateWithoutCostQuarterlyInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutCostQuarterlyInput)
    update!: JobInfoUpdateWithoutCostQuarterlyInput;

    @Field(() => JobInfoCreateWithoutCostQuarterlyInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostQuarterlyInput)
    create!: JobInfoCreateWithoutCostQuarterlyInput;
}
