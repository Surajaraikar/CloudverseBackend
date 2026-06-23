import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByRegionWhereInput } from '../cost-monthly-by-region/cost-monthly-by-region-where.input';
import { Type } from 'class-transformer';
import { CostMonthlyByRegionOrderByWithRelationInput } from '../cost-monthly-by-region/cost-monthly-by-region-order-by-with-relation.input';
import { CostMonthlyByRegionWhereUniqueInput } from '../cost-monthly-by-region/cost-monthly-by-region-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostMonthlyByRegionScalarFieldEnum } from '../cost-monthly-by-region/cost-monthly-by-region-scalar-field.enum';

@ArgsType()
export class FindFirstCostMonthlyByRegionOrThrowArgs {

    @Field(() => CostMonthlyByRegionWhereInput, {nullable:true})
    @Type(() => CostMonthlyByRegionWhereInput)
    where?: CostMonthlyByRegionWhereInput;

    @Field(() => [CostMonthlyByRegionOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostMonthlyByRegionOrderByWithRelationInput>;

    @Field(() => CostMonthlyByRegionWhereUniqueInput, {nullable:true})
    cursor?: CostMonthlyByRegionWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CostMonthlyByRegionScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CostMonthlyByRegionScalarFieldEnum>;
}
