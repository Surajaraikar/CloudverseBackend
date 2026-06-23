import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByResourceTypeWhereInput } from '../cost-monthly-by-resource-type/cost-monthly-by-resource-type-where.input';
import { Type } from 'class-transformer';
import { CostMonthlyByResourceTypeOrderByWithRelationInput } from '../cost-monthly-by-resource-type/cost-monthly-by-resource-type-order-by-with-relation.input';
import { CostMonthlyByResourceTypeWhereUniqueInput } from '../cost-monthly-by-resource-type/cost-monthly-by-resource-type-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostMonthlyByResourceTypeScalarFieldEnum } from '../cost-monthly-by-resource-type/cost-monthly-by-resource-type-scalar-field.enum';

@ArgsType()
export class FindFirstCostMonthlyByResourceTypeOrThrowArgs {

    @Field(() => CostMonthlyByResourceTypeWhereInput, {nullable:true})
    @Type(() => CostMonthlyByResourceTypeWhereInput)
    where?: CostMonthlyByResourceTypeWhereInput;

    @Field(() => [CostMonthlyByResourceTypeOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostMonthlyByResourceTypeOrderByWithRelationInput>;

    @Field(() => CostMonthlyByResourceTypeWhereUniqueInput, {nullable:true})
    cursor?: CostMonthlyByResourceTypeWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CostMonthlyByResourceTypeScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CostMonthlyByResourceTypeScalarFieldEnum>;
}
