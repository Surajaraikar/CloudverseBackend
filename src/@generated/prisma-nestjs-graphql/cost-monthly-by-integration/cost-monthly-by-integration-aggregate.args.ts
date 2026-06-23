import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByIntegrationWhereInput } from './cost-monthly-by-integration-where.input';
import { Type } from 'class-transformer';
import { CostMonthlyByIntegrationOrderByWithRelationInput } from './cost-monthly-by-integration-order-by-with-relation.input';
import { CostMonthlyByIntegrationWhereUniqueInput } from './cost-monthly-by-integration-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostMonthlyByIntegrationCountAggregateInput } from './cost-monthly-by-integration-count-aggregate.input';
import { CostMonthlyByIntegrationAvgAggregateInput } from './cost-monthly-by-integration-avg-aggregate.input';
import { CostMonthlyByIntegrationSumAggregateInput } from './cost-monthly-by-integration-sum-aggregate.input';
import { CostMonthlyByIntegrationMinAggregateInput } from './cost-monthly-by-integration-min-aggregate.input';
import { CostMonthlyByIntegrationMaxAggregateInput } from './cost-monthly-by-integration-max-aggregate.input';

@ArgsType()
export class CostMonthlyByIntegrationAggregateArgs {

    @Field(() => CostMonthlyByIntegrationWhereInput, {nullable:true})
    @Type(() => CostMonthlyByIntegrationWhereInput)
    where?: CostMonthlyByIntegrationWhereInput;

    @Field(() => [CostMonthlyByIntegrationOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostMonthlyByIntegrationOrderByWithRelationInput>;

    @Field(() => CostMonthlyByIntegrationWhereUniqueInput, {nullable:true})
    cursor?: CostMonthlyByIntegrationWhereUniqueInput;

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
