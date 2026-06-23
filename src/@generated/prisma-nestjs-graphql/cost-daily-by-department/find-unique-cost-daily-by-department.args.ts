import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByDepartmentWhereUniqueInput } from './cost-daily-by-department-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCostDailyByDepartmentArgs {

    @Field(() => CostDailyByDepartmentWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByDepartmentWhereUniqueInput)
    where!: CostDailyByDepartmentWhereUniqueInput;
}
