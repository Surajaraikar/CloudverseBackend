import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { IntegrationWhereInput } from './integration-where.input';
import { Type } from 'class-transformer';
import { IntegrationOrderByWithRelationInput } from './integration-order-by-with-relation.input';
import { IntegrationWhereUniqueInput } from './integration-where-unique.input';
import { Int } from '@nestjs/graphql';
import { IntegrationCountAggregateInput } from './integration-count-aggregate.input';
import { IntegrationAvgAggregateInput } from './integration-avg-aggregate.input';
import { IntegrationSumAggregateInput } from './integration-sum-aggregate.input';
import { IntegrationMinAggregateInput } from './integration-min-aggregate.input';
import { IntegrationMaxAggregateInput } from './integration-max-aggregate.input';

@ArgsType()
export class IntegrationAggregateArgs {

    @Field(() => IntegrationWhereInput, {nullable:true})
    @Type(() => IntegrationWhereInput)
    where?: IntegrationWhereInput;

    @Field(() => [IntegrationOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<IntegrationOrderByWithRelationInput>;

    @Field(() => IntegrationWhereUniqueInput, {nullable:true})
    cursor?: IntegrationWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => IntegrationCountAggregateInput, {nullable:true})
    _count?: IntegrationCountAggregateInput;

    @Field(() => IntegrationAvgAggregateInput, {nullable:true})
    _avg?: IntegrationAvgAggregateInput;

    @Field(() => IntegrationSumAggregateInput, {nullable:true})
    _sum?: IntegrationSumAggregateInput;

    @Field(() => IntegrationMinAggregateInput, {nullable:true})
    _min?: IntegrationMinAggregateInput;

    @Field(() => IntegrationMaxAggregateInput, {nullable:true})
    _max?: IntegrationMaxAggregateInput;
}
