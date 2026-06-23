import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByDepartmentWhereInput } from '../cost-daily-by-department/cost-daily-by-department-where.input';
import { Type } from 'class-transformer';
import { CostDailyByDepartmentOrderByWithRelationInput } from '../cost-daily-by-department/cost-daily-by-department-order-by-with-relation.input';
import { CostDailyByDepartmentWhereUniqueInput } from '../cost-daily-by-department/cost-daily-by-department-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostDailyByDepartmentScalarFieldEnum } from '../cost-daily-by-department/cost-daily-by-department-scalar-field.enum';

@ArgsType()
export class FindFirstCostDailyByDepartmentOrThrowArgs {

    @Field(() => CostDailyByDepartmentWhereInput, {nullable:true})
    @Type(() => CostDailyByDepartmentWhereInput)
    where?: CostDailyByDepartmentWhereInput;

    @Field(() => [CostDailyByDepartmentOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostDailyByDepartmentOrderByWithRelationInput>;

    @Field(() => CostDailyByDepartmentWhereUniqueInput, {nullable:true})
    cursor?: CostDailyByDepartmentWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CostDailyByDepartmentScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CostDailyByDepartmentScalarFieldEnum>;
}
