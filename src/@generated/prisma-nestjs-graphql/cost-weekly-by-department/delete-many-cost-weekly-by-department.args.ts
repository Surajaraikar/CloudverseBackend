import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByDepartmentWhereInput } from './cost-weekly-by-department-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCostWeeklyByDepartmentArgs {

    @Field(() => CostWeeklyByDepartmentWhereInput, {nullable:true})
    @Type(() => CostWeeklyByDepartmentWhereInput)
    where?: CostWeeklyByDepartmentWhereInput;
}
