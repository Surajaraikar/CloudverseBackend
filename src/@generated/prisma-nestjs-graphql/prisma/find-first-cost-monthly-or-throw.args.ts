import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyWhereInput } from '../cost-monthly/cost-monthly-where.input';
import { Type } from 'class-transformer';
import { CostMonthlyOrderByWithRelationInput } from '../cost-monthly/cost-monthly-order-by-with-relation.input';
import { CostMonthlyWhereUniqueInput } from '../cost-monthly/cost-monthly-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostMonthlyScalarFieldEnum } from '../cost-monthly/cost-monthly-scalar-field.enum';

@ArgsType()
export class FindFirstCostMonthlyOrThrowArgs {

    @Field(() => CostMonthlyWhereInput, {nullable:true})
    @Type(() => CostMonthlyWhereInput)
    where?: CostMonthlyWhereInput;

    @Field(() => [CostMonthlyOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostMonthlyOrderByWithRelationInput>;

    @Field(() => CostMonthlyWhereUniqueInput, {nullable:true})
    cursor?: CostMonthlyWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CostMonthlyScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CostMonthlyScalarFieldEnum>;
}
