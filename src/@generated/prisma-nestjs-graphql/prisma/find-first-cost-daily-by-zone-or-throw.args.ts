import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByZoneWhereInput } from '../cost-daily-by-zone/cost-daily-by-zone-where.input';
import { Type } from 'class-transformer';
import { CostDailyByZoneOrderByWithRelationInput } from '../cost-daily-by-zone/cost-daily-by-zone-order-by-with-relation.input';
import { CostDailyByZoneWhereUniqueInput } from '../cost-daily-by-zone/cost-daily-by-zone-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostDailyByZoneScalarFieldEnum } from '../cost-daily-by-zone/cost-daily-by-zone-scalar-field.enum';

@ArgsType()
export class FindFirstCostDailyByZoneOrThrowArgs {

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

    @Field(() => [CostDailyByZoneScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CostDailyByZoneScalarFieldEnum>;
}
