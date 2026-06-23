import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByDepartmentWhereInput } from '../cost-monthly-by-department/cost-monthly-by-department-where.input';
import { Type } from 'class-transformer';
import { CostMonthlyByDepartmentOrderByWithRelationInput } from '../cost-monthly-by-department/cost-monthly-by-department-order-by-with-relation.input';
import { CostMonthlyByDepartmentWhereUniqueInput } from '../cost-monthly-by-department/cost-monthly-by-department-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostMonthlyByDepartmentScalarFieldEnum } from '../cost-monthly-by-department/cost-monthly-by-department-scalar-field.enum';

@ArgsType()
export class FindFirstCostMonthlyByDepartmentOrThrowArgs {

    @Field(() => CostMonthlyByDepartmentWhereInput, {nullable:true})
    @Type(() => CostMonthlyByDepartmentWhereInput)
    where?: CostMonthlyByDepartmentWhereInput;

    @Field(() => [CostMonthlyByDepartmentOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostMonthlyByDepartmentOrderByWithRelationInput>;

    @Field(() => CostMonthlyByDepartmentWhereUniqueInput, {nullable:true})
    cursor?: CostMonthlyByDepartmentWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CostMonthlyByDepartmentScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CostMonthlyByDepartmentScalarFieldEnum>;
}
