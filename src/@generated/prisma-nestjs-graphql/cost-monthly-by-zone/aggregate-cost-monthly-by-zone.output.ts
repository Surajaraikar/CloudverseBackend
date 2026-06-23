import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CostMonthlyByZoneCountAggregate } from './cost-monthly-by-zone-count-aggregate.output';
import { CostMonthlyByZoneAvgAggregate } from './cost-monthly-by-zone-avg-aggregate.output';
import { CostMonthlyByZoneSumAggregate } from './cost-monthly-by-zone-sum-aggregate.output';
import { CostMonthlyByZoneMinAggregate } from './cost-monthly-by-zone-min-aggregate.output';
import { CostMonthlyByZoneMaxAggregate } from './cost-monthly-by-zone-max-aggregate.output';

@ObjectType()
export class AggregateCostMonthlyByZone {

    @Field(() => CostMonthlyByZoneCountAggregate, {nullable:true})
    _count?: CostMonthlyByZoneCountAggregate;

    @Field(() => CostMonthlyByZoneAvgAggregate, {nullable:true})
    _avg?: CostMonthlyByZoneAvgAggregate;

    @Field(() => CostMonthlyByZoneSumAggregate, {nullable:true})
    _sum?: CostMonthlyByZoneSumAggregate;

    @Field(() => CostMonthlyByZoneMinAggregate, {nullable:true})
    _min?: CostMonthlyByZoneMinAggregate;

    @Field(() => CostMonthlyByZoneMaxAggregate, {nullable:true})
    _max?: CostMonthlyByZoneMaxAggregate;
}
