import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByZoneWhereInput } from './cost-daily-by-zone-where.input';
import { Type } from 'class-transformer';
import { CostDailyByZoneOrderByWithRelationInput } from './cost-daily-by-zone-order-by-with-relation.input';
import { CostDailyByZoneWhereUniqueInput } from './cost-daily-by-zone-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostDailyByZoneCountAggregateInput } from './cost-daily-by-zone-count-aggregate.input';
import { CostDailyByZoneAvgAggregateInput } from './cost-daily-by-zone-avg-aggregate.input';
import { CostDailyByZoneSumAggregateInput } from './cost-daily-by-zone-sum-aggregate.input';
import { CostDailyByZoneMinAggregateInput } from './cost-daily-by-zone-min-aggregate.input';
import { CostDailyByZoneMaxAggregateInput } from './cost-daily-by-zone-max-aggregate.input';

@ArgsType()
export class CostDailyByZoneAggregateArgs {

    @Field(() => CostDailyByZoneWhereInput, {nullable:true})
    @Type(() => CostDailyByZoneWhereInput)
    where?: CostDailyByZoneWhereInput;

    @Field(() => [CostDailyByZoneOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostDailyByZoneOrderByWithRelationInput>;

    @Field(() => CostDailyByZoneWhereUniqueInput, {nullable:true})
    cursor?: CostDailyByZoneWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CostDailyByZoneCountAggregateInput, {nullable:true})
    _count?: CostDailyByZoneCountAggregateInput;

    @Field(() => CostDailyByZoneAvgAggregateInput, {nullable:true})
    _avg?: CostDailyByZoneAvgAggregateInput;

    @Field(() => CostDailyByZoneSumAggregateInput, {nullable:true})
    _sum?: CostDailyByZoneSumAggregateInput;

    @Field(() => CostDailyByZoneMinAggregateInput, {nullable:true})
    _min?: CostDailyByZoneMinAggregateInput;

    @Field(() => CostDailyByZoneMaxAggregateInput, {nullable:true})
    _max?: CostDailyByZoneMaxAggregateInput;
}
