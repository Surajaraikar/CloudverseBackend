import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByRegionWhereInput } from '../cost-daily-by-region/cost-daily-by-region-where.input';
import { Type } from 'class-transformer';
import { CostDailyByRegionOrderByWithRelationInput } from '../cost-daily-by-region/cost-daily-by-region-order-by-with-relation.input';
import { CostDailyByRegionWhereUniqueInput } from '../cost-daily-by-region/cost-daily-by-region-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostDailyByRegionScalarFieldEnum } from '../cost-daily-by-region/cost-daily-by-region-scalar-field.enum';

@ArgsType()
export class FindFirstCostDailyByRegionOrThrowArgs {

    @Field(() => CostDailyByRegionWhereInput, {nullable:true})
    @Type(() => CostDailyByRegionWhereInput)
    where?: CostDailyByRegionWhereInput;

    @Field(() => [CostDailyByRegionOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostDailyByRegionOrderByWithRelationInput>;

    @Field(() => CostDailyByRegionWhereUniqueInput, {nullable:true})
    cursor?: CostDailyByRegionWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CostDailyByRegionScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CostDailyByRegionScalarFieldEnum>;
}
