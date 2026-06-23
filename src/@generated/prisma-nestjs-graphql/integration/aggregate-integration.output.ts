import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { IntegrationCountAggregate } from './integration-count-aggregate.output';
import { IntegrationAvgAggregate } from './integration-avg-aggregate.output';
import { IntegrationSumAggregate } from './integration-sum-aggregate.output';
import { IntegrationMinAggregate } from './integration-min-aggregate.output';
import { IntegrationMaxAggregate } from './integration-max-aggregate.output';

@ObjectType()
export class AggregateIntegration {

    @Field(() => IntegrationCountAggregate, {nullable:true})
    _count?: IntegrationCountAggregate;

    @Field(() => IntegrationAvgAggregate, {nullable:true})
    _avg?: IntegrationAvgAggregate;

    @Field(() => IntegrationSumAggregate, {nullable:true})
    _sum?: IntegrationSumAggregate;

    @Field(() => IntegrationMinAggregate, {nullable:true})
    _min?: IntegrationMinAggregate;

    @Field(() => IntegrationMaxAggregate, {nullable:true})
    _max?: IntegrationMaxAggregate;
}
