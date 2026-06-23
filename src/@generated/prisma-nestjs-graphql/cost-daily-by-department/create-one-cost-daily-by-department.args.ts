import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByDepartmentCreateInput } from './cost-daily-by-department-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneCostDailyByDepartmentArgs {

    @Field(() => CostDailyByDepartmentCreateInput, {nullable:false})
    @Type(() => CostDailyByDepartmentCreateInput)
    @ValidateNested()
    data!: CostDailyByDepartmentCreateInput;
}
