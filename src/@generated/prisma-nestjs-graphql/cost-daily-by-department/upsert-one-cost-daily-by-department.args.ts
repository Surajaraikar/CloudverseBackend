import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByDepartmentWhereUniqueInput } from './cost-daily-by-department-where-unique.input';
import { Type } from 'class-transformer';
import { CostDailyByDepartmentCreateInput } from './cost-daily-by-department-create.input';
import { CostDailyByDepartmentUpdateInput } from './cost-daily-by-department-update.input';

@ArgsType()
export class UpsertOneCostDailyByDepartmentArgs {

    @Field(() => CostDailyByDepartmentWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByDepartmentWhereUniqueInput)
    where!: CostDailyByDepartmentWhereUniqueInput;

    @Field(() => CostDailyByDepartmentCreateInput, {nullable:false})
    @Type(() => CostDailyByDepartmentCreateInput)
    create!: CostDailyByDepartmentCreateInput;

    @Field(() => CostDailyByDepartmentUpdateInput, {nullable:false})
    @Type(() => CostDailyByDepartmentUpdateInput)
    update!: CostDailyByDepartmentUpdateInput;
}
