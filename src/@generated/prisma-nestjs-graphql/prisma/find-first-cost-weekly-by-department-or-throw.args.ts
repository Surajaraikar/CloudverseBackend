import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByDepartmentWhereInput } from '../cost-weekly-by-department/cost-weekly-by-department-where.input';
import { Type } from 'class-transformer';
import { CostWeeklyByDepartmentOrderByWithRelationInput } from '../cost-weekly-by-department/cost-weekly-by-department-order-by-with-relation.input';
import { CostWeeklyByDepartmentWhereUniqueInput } from '../cost-weekly-by-department/cost-weekly-by-department-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostWeeklyByDepartmentScalarFieldEnum } from '../cost-weekly-by-department/cost-weekly-by-department-scalar-field.enum';

@ArgsType()
export class FindFirstCostWeeklyByDepartmentOrThrowArgs {

    @Field(() => CostWeeklyByDepartmentWhereInput, {nullable:true})
    @Type(() => CostWeeklyByDepartmentWhereInput)
    where?: CostWeeklyByDepartmentWhereInput;

    @Field(() => [CostWeeklyByDepartmentOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostWeeklyByDepartmentOrderByWithRelationInput>;

    @Field(() => CostWeeklyByDepartmentWhereUniqueInput, {nullable:true})
    cursor?: CostWeeklyByDepartmentWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CostWeeklyByDepartmentScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CostWeeklyByDepartmentScalarFieldEnum>;
}
