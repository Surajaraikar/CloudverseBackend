import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostQuarterlyWhereUniqueInput } from './cost-quarterly-where-unique.input';
import { Type } from 'class-transformer';
import { CostQuarterlyUpdateWithoutJobInfoInput } from './cost-quarterly-update-without-job-info.input';
import { CostQuarterlyCreateWithoutJobInfoInput } from './cost-quarterly-create-without-job-info.input';

@InputType()
export class CostQuarterlyUpsertWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostQuarterlyWhereUniqueInput, {nullable:false})
    @Type(() => CostQuarterlyWhereUniqueInput)
    where!: CostQuarterlyWhereUniqueInput;

    @Field(() => CostQuarterlyUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostQuarterlyUpdateWithoutJobInfoInput)
    update!: CostQuarterlyUpdateWithoutJobInfoInput;

    @Field(() => CostQuarterlyCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostQuarterlyCreateWithoutJobInfoInput)
    create!: CostQuarterlyCreateWithoutJobInfoInput;
}
