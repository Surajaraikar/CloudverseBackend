import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostQuarterlyWhereInput } from './cost-quarterly-where.input';
import { Type } from 'class-transformer';
import { CostQuarterlyOrderByWithRelationInput } from './cost-quarterly-order-by-with-relation.input';
import { CostQuarterlyWhereUniqueInput } from './cost-quarterly-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostQuarterlyCountAggregateInput } from './cost-quarterly-count-aggregate.input';
import { CostQuarterlyAvgAggregateInput } from './cost-quarterly-avg-aggregate.input';
import { CostQuarterlySumAggregateInput } from './cost-quarterly-sum-aggregate.input';
import { CostQuarterlyMinAggregateInput } from './cost-quarterly-min-aggregate.input';
import { CostQuarterlyMaxAggregateInput } from './cost-quarterly-max-aggregate.input';

@ArgsType()
export class CostQuarterlyAggregateArgs {

    @Field(() => CostQuarterlyWhereInput, {nullable:true})
    @Type(() => CostQuarterlyWhereInput)
    where?: CostQuarterlyWhereInput;

    @Field(() => [CostQuarterlyOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostQuarterlyOrderByWithRelationInput>;

    @Field(() => CostQuarterlyWhereUniqueInput, {nullable:true})
    cursor?: CostQuarterlyWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CostQuarterlyCountAggregateInput, {nullable:true})
    _count?: CostQuarterlyCountAggregateInput;

    @Field(() => CostQuarterlyAvgAggregateInput, {nullable:true})
    _avg?: CostQuarterlyAvgAggregateInput;

    @Field(() => CostQuarterlySumAggregateInput, {nullable:true})
    _sum?: CostQuarterlySumAggregateInput;

    @Field(() => CostQuarterlyMinAggregateInput, {nullable:true})
    _min?: CostQuarterlyMinAggregateInput;

    @Field(() => CostQuarterlyMaxAggregateInput, {nullable:true})
    _max?: CostQuarterlyMaxAggregateInput;
}
