import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostQuarterlyWhereUniqueInput } from './cost-quarterly-where-unique.input';
import { Type } from 'class-transformer';
import { CostQuarterlyUpdateWithoutJobInfoInput } from './cost-quarterly-update-without-job-info.input';

@InputType()
export class CostQuarterlyUpdateWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostQuarterlyWhereUniqueInput, {nullable:false})
    @Type(() => CostQuarterlyWhereUniqueInput)
    where!: CostQuarterlyWhereUniqueInput;

    @Field(() => CostQuarterlyUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostQuarterlyUpdateWithoutJobInfoInput)
    data!: CostQuarterlyUpdateWithoutJobInfoInput;
}
