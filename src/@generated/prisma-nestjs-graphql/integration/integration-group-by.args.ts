import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { IntegrationWhereInput } from './integration-where.input';
import { Type } from 'class-transformer';
import { IntegrationOrderByWithAggregationInput } from './integration-order-by-with-aggregation.input';
import { IntegrationScalarFieldEnum } from './integration-scalar-field.enum';
import { IntegrationScalarWhereWithAggregatesInput } from './integration-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { IntegrationCountAggregateInput } from './integration-count-aggregate.input';
import { IntegrationAvgAggregateInput } from './integration-avg-aggregate.input';
import { IntegrationSumAggregateInput } from './integration-sum-aggregate.input';
import { IntegrationMinAggregateInput } from './integration-min-aggregate.input';
import { IntegrationMaxAggregateInput } from './integration-max-aggregate.input';

@ArgsType()
export class IntegrationGroupByArgs {

    @Field(() => IntegrationWhereInput, {nullable:true})
    @Type(() => IntegrationWhereInput)
    where?: IntegrationWhereInput;

    @Field(() => [IntegrationOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<IntegrationOrderByWithAggregationInput>;

    @Field(() => [IntegrationScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof IntegrationScalarFieldEnum>;

    @Field(() => IntegrationScalarWhereWithAggregatesInput, {nullable:true})
    having?: IntegrationScalarWhereWithAggregatesInput;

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
