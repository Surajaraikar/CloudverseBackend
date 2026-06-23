import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CostQuarterlyCountAggregate } from './cost-quarterly-count-aggregate.output';
import { CostQuarterlyAvgAggregate } from './cost-quarterly-avg-aggregate.output';
import { CostQuarterlySumAggregate } from './cost-quarterly-sum-aggregate.output';
import { CostQuarterlyMinAggregate } from './cost-quarterly-min-aggregate.output';
import { CostQuarterlyMaxAggregate } from './cost-quarterly-max-aggregate.output';

@ObjectType()
export class AggregateCostQuarterly {

    @Field(() => CostQuarterlyCountAggregate, {nullable:true})
    _count?: CostQuarterlyCountAggregate;

    @Field(() => CostQuarterlyAvgAggregate, {nullable:true})
    _avg?: CostQuarterlyAvgAggregate;

    @Field(() => CostQuarterlySumAggregate, {nullable:true})
    _sum?: CostQuarterlySumAggregate;

    @Field(() => CostQuarterlyMinAggregate, {nullable:true})
    _min?: CostQuarterlyMinAggregate;

    @Field(() => CostQuarterlyMaxAggregate, {nullable:true})
    _max?: CostQuarterlyMaxAggregate;
}
