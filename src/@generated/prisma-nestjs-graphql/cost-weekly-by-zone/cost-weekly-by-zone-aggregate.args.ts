import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByZoneWhereInput } from './cost-weekly-by-zone-where.input';
import { Type } from 'class-transformer';
import { CostWeeklyByZoneOrderByWithRelationInput } from './cost-weekly-by-zone-order-by-with-relation.input';
import { CostWeeklyByZoneWhereUniqueInput } from './cost-weekly-by-zone-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostWeeklyByZoneCountAggregateInput } from './cost-weekly-by-zone-count-aggregate.input';
import { CostWeeklyByZoneAvgAggregateInput } from './cost-weekly-by-zone-avg-aggregate.input';
import { CostWeeklyByZoneSumAggregateInput } from './cost-weekly-by-zone-sum-aggregate.input';
import { CostWeeklyByZoneMinAggregateInput } from './cost-weekly-by-zone-min-aggregate.input';
import { CostWeeklyByZoneMaxAggregateInput } from './cost-weekly-by-zone-max-aggregate.input';

@ArgsType()
export class CostWeeklyByZoneAggregateArgs {

    @Field(() => CostWeeklyByZoneWhereInput, {nullable:true})
    @Type(() => CostWeeklyByZoneWhereInput)
    where?: CostWeeklyByZoneWhereInput;

    @Field(() => [CostWeeklyByZoneOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostWeeklyByZoneOrderByWithRelationInput>;

    @Field(() => CostWeeklyByZoneWhereUniqueInput, {nullable:true})
    cursor?: CostWeeklyByZoneWhereUniqueInput;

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
