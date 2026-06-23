import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByDepartmentWhereInput } from './cost-daily-by-department-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCostDailyByDepartmentArgs {

    @Field(() => CostDailyByDepartmentWhereInput, {nullable:true})
    @Type(() => CostDailyByDepartmentWhereInput)
    where?: CostDailyByDepartmentWhereInput;
}
