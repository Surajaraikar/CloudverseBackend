import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByZoneWhereInput } from './cost-monthly-by-zone-where.input';
import { Type } from 'class-transformer';
import { CostMonthlyByZoneOrderByWithRelationInput } from './cost-monthly-by-zone-order-by-with-relation.input';
import { CostMonthlyByZoneWhereUniqueInput } from './cost-monthly-by-zone-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostMonthlyByZoneCountAggregateInput } from './cost-monthly-by-zone-count-aggregate.input';
import { CostMonthlyByZoneAvgAggregateInput } from './cost-monthly-by-zone-avg-aggregate.input';
import { CostMonthlyByZoneSumAggregateInput } from './cost-monthly-by-zone-sum-aggregate.input';
import { CostMonthlyByZoneMinAggregateInput } from './cost-monthly-by-zone-min-aggregate.input';
import { CostMonthlyByZoneMaxAggregateInput } from './cost-monthly-by-zone-max-aggregate.input';

@ArgsType()
export class CostMonthlyByZoneAggregateArgs {

    @Field(() => CostMonthlyByZoneWhereInput, {nullable:true})
    @Type(() => CostMonthlyByZoneWhereInput)
    where?: CostMonthlyByZoneWhereInput;

    @Field(() => [CostMonthlyByZoneOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostMonthlyByZoneOrderByWithRelationInput>;

    @Field(() => CostMonthlyByZoneWhereUniqueInput, {nullable:true})
    cursor?: CostMonthlyByZoneWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CostMonthlyByZoneCountAggregateInput, {nullable:true})
    _count?: CostMonthlyByZoneCountAggregateInput;

    @Field(() => CostMonthlyByZoneAvgAggregateInput, {nullable:true})
    _avg?: CostMonthlyByZoneAvgAggregateInput;

    @Field(() => CostMonthlyByZoneSumAggregateInput, {nullable:true})
    _sum?: CostMonthlyByZoneSumAggregateInput;

    @Field(() => CostMonthlyByZoneMinAggregateInput, {nullable:true})
    _min?: CostMonthlyByZoneMinAggregateInput;

    @Field(() => CostMonthlyByZoneMaxAggregateInput, {nullable:true})
    _max?: CostMonthlyByZoneMaxAggregateInput;
}
