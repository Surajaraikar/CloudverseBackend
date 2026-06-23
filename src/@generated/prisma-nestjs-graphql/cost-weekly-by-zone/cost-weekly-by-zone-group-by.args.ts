import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByZoneWhereInput } from './cost-weekly-by-zone-where.input';
import { Type } from 'class-transformer';
import { CostWeeklyByZoneOrderByWithAggregationInput } from './cost-weekly-by-zone-order-by-with-aggregation.input';
import { CostWeeklyByZoneScalarFieldEnum } from './cost-weekly-by-zone-scalar-field.enum';
import { CostWeeklyByZoneScalarWhereWithAggregatesInput } from './cost-weekly-by-zone-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CostWeeklyByZoneCountAggregateInput } from './cost-weekly-by-zone-count-aggregate.input';
import { CostWeeklyByZoneAvgAggregateInput } from './cost-weekly-by-zone-avg-aggregate.input';
import { CostWeeklyByZoneSumAggregateInput } from './cost-weekly-by-zone-sum-aggregate.input';
import { CostWeeklyByZoneMinAggregateInput } from './cost-weekly-by-zone-min-aggregate.input';
import { CostWeeklyByZoneMaxAggregateInput } from './cost-weekly-by-zone-max-aggregate.input';

@ArgsType()
export class CostWeeklyByZoneGroupByArgs {

    @Field(() => CostWeeklyByZoneWhereInput, {nullable:true})
    @Type(() => CostWeeklyByZoneWhereInput)
    where?: CostWeeklyByZoneWhereInput;

    @Field(() => [CostWeeklyByZoneOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CostWeeklyByZoneOrderByWithAggregationInput>;

    @Field(() => [CostWeeklyByZoneScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CostWeeklyByZoneScalarFieldEnum>;

    @Field(() => CostWeeklyByZoneScalarWhereWithAggregatesInput, {nullable:true})
    having?: CostWeeklyByZoneScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CostWeeklyByZoneCountAggregateInput, {nullable:true})
    _count?: CostWeeklyByZoneCountAggregateInput;

    @Field(() => CostWeeklyByZoneAvgAggregateInput, {nullable:true})
    _avg?: CostWeeklyByZoneAvgAggregateInput;

    @Field(() => CostWeeklyByZoneSumAggregateInput, {nullable:true})
    _sum?: CostWeeklyByZoneSumAggregateInput;

    @Field(() => CostWeeklyByZoneMinAggregateInput, {nullable:true})
    _min?: CostWeeklyByZoneMinAggregateInput;

    @Field(() => CostWeeklyByZoneMaxAggregateInput, {nullable:true})
    _max?: CostWeeklyByZoneMaxAggregateInput;
}
