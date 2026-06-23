import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CostMonthlyByIntegrationCountAggregate } from './cost-monthly-by-integration-count-aggregate.output';
import { CostMonthlyByIntegrationAvgAggregate } from './cost-monthly-by-integration-avg-aggregate.output';
import { CostMonthlyByIntegrationSumAggregate } from './cost-monthly-by-integration-sum-aggregate.output';
import { CostMonthlyByIntegrationMinAggregate } from './cost-monthly-by-integration-min-aggregate.output';
import { CostMonthlyByIntegrationMaxAggregate } from './cost-monthly-by-integration-max-aggregate.output';

@ObjectType()
export class AggregateCostMonthlyByIntegration {

    @Field(() => CostMonthlyByIntegrationCountAggregate, {nullable:true})
    _count?: CostMonthlyByIntegrationCountAggregate;

    @Field(() => CostMonthlyByIntegrationAvgAggregate, {nullable:true})
    _avg?: CostMonthlyByIntegrationAvgAggregate;

    @Field(() => CostMonthlyByIntegrationSumAggregate, {nullable:true})
    _sum?: CostMonthlyByIntegrationSumAggregate;

    @Field(() => CostMonthlyByIntegrationMinAggregate, {nullable:true})
    _min?: CostMonthlyByIntegrationMinAggregate;

    @Field(() => CostMonthlyByIntegrationMaxAggregate, {nullable:true})
    _max?: CostMonthlyByIntegrationMaxAggregate;
}
