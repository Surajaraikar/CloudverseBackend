import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByDepartmentCreateInput } from './cost-weekly-by-department-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneCostWeeklyByDepartmentArgs {

    @Field(() => CostWeeklyByDepartmentCreateInput, {nullable:false})
    @Type(() => CostWeeklyByDepartmentCreateInput)
    @ValidateNested()
    data!: CostWeeklyByDepartmentCreateInput;
}
