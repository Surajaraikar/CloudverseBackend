import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByIntegrationWhereInput } from './cost-monthly-by-integration-where.input';
import { Type } from 'class-transformer';
import { CostMonthlyByIntegrationOrderByWithAggregationInput } from './cost-monthly-by-integration-order-by-with-aggregation.input';
import { CostMonthlyByIntegrationScalarFieldEnum } from './cost-monthly-by-integration-scalar-field.enum';
import { CostMonthlyByIntegrationScalarWhereWithAggregatesInput } from './cost-monthly-by-integration-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CostMonthlyByIntegrationCountAggregateInput } from './cost-monthly-by-integration-count-aggregate.input';
import { CostMonthlyByIntegrationAvgAggregateInput } from './cost-monthly-by-integration-avg-aggregate.input';
import { CostMonthlyByIntegrationSumAggregateInput } from './cost-monthly-by-integration-sum-aggregate.input';
import { CostMonthlyByIntegrationMinAggregateInput } from './cost-monthly-by-integration-min-aggregate.input';
import { CostMonthlyByIntegrationMaxAggregateInput } from './cost-monthly-by-integration-max-aggregate.input';

@ArgsType()
export class CostMonthlyByIntegrationGroupByArgs {

    @Field(() => CostMonthlyByIntegrationWhereInput, {nullable:true})
    @Type(() => CostMonthlyByIntegrationWhereInput)
    where?: CostMonthlyByIntegrationWhereInput;

    @Field(() => [CostMonthlyByIntegrationOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CostMonthlyByIntegrationOrderByWithAggregationInput>;

    @Field(() => [CostMonthlyByIntegrationScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CostMonthlyByIntegrationScalarFieldEnum>;

    @Field(() => CostMonthlyByIntegrationScalarWhereWithAggregatesInput, {nullable:true})
    having?: CostMonthlyByIntegrationScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CostMonthlyByIntegrationCountAggregateInput, {nullable:true})
    _count?: CostMonthlyByIntegrationCountAggregateInput;

    @Field(() => CostMonthlyByIntegrationAvgAggregateInput, {nullable:true})
    _avg?: CostMonthlyByIntegrationAvgAggregateInput;

    @Field(() => CostMonthlyByIntegrationSumAggregateInput, {nullable:true})
    _sum?: CostMonthlyByIntegrationSumAggregateInput;

    @Field(() => CostMonthlyByIntegrationMinAggregateInput, {nullable:true})
    _min?: CostMonthlyByIntegrationMinAggregateInput;

    @Field(() => CostMonthlyByIntegrationMaxAggregateInput, {nullable:true})
    _max?: CostMonthlyByIntegrationMaxAggregateInput;
}
