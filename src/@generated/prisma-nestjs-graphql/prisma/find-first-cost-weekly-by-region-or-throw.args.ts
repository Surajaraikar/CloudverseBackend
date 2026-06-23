import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByRegionWhereInput } from '../cost-weekly-by-region/cost-weekly-by-region-where.input';
import { Type } from 'class-transformer';
import { CostWeeklyByRegionOrderByWithRelationInput } from '../cost-weekly-by-region/cost-weekly-by-region-order-by-with-relation.input';
import { CostWeeklyByRegionWhereUniqueInput } from '../cost-weekly-by-region/cost-weekly-by-region-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostWeeklyByRegionScalarFieldEnum } from '../cost-weekly-by-region/cost-weekly-by-region-scalar-field.enum';

@ArgsType()
export class FindFirstCostWeeklyByRegionOrThrowArgs {

    @Field(() => CostWeeklyByRegionWhereInput, {nullable:true})
    @Type(() => CostWeeklyByRegionWhereInput)
    where?: CostWeeklyByRegionWhereInput;

    @Field(() => [CostWeeklyByRegionOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostWeeklyByRegionOrderByWithRelationInput>;

    @Field(() => CostWeeklyByRegionWhereUniqueInput, {nullable:true})
    cursor?: CostWeeklyByRegionWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CostWeeklyByRegionScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CostWeeklyByRegionScalarFieldEnum>;
}
