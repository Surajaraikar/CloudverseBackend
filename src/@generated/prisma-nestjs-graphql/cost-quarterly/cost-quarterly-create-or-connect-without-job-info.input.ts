import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostQuarterlyWhereUniqueInput } from './cost-quarterly-where-unique.input';
import { Type } from 'class-transformer';
import { CostQuarterlyCreateWithoutJobInfoInput } from './cost-quarterly-create-without-job-info.input';

@InputType()
export class CostQuarterlyCreateOrConnectWithoutJobInfoInput {

    @Field(() => CostQuarterlyWhereUniqueInput, {nullable:false})
    @Type(() => CostQuarterlyWhereUniqueInput)
    where!: CostQuarterlyWhereUniqueInput;

    @Field(() => CostQuarterlyCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostQuarterlyCreateWithoutJobInfoInput)
    create!: CostQuarterlyCreateWithoutJobInfoInput;
}
