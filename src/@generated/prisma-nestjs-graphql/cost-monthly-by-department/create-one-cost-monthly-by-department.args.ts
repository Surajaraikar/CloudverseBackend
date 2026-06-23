import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByDepartmentCreateInput } from './cost-monthly-by-department-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneCostMonthlyByDepartmentArgs {

    @Field(() => CostMonthlyByDepartmentCreateInput, {nullable:false})
    @Type(() => CostMonthlyByDepartmentCreateInput)
    @ValidateNested()
    data!: CostMonthlyByDepartmentCreateInput;
}
