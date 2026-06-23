import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByDepartmentUpdateInput } from './cost-daily-by-department-update.input';
import { Type } from 'class-transformer';
import { CostDailyByDepartmentWhereUniqueInput } from './cost-daily-by-department-where-unique.input';

@ArgsType()
export class UpdateOneCostDailyByDepartmentArgs {

    @Field(() => CostDailyByDepartmentUpdateInput, {nullable:false})
    @Type(() => CostDailyByDepartmentUpdateInput)
    data!: CostDailyByDepartmentUpdateInput;

    @Field(() => CostDailyByDepartmentWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByDepartmentWhereUniqueInput)
    where!: CostDailyByDepartmentWhereUniqueInput;
}
