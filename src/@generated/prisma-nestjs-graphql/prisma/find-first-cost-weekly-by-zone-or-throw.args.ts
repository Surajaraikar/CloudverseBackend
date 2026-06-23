import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByZoneWhereInput } from '../cost-weekly-by-zone/cost-weekly-by-zone-where.input';
import { Type } from 'class-transformer';
import { CostWeeklyByZoneOrderByWithRelationInput } from '../cost-weekly-by-zone/cost-weekly-by-zone-order-by-with-relation.input';
import { CostWeeklyByZoneWhereUniqueInput } from '../cost-weekly-by-zone/cost-weekly-by-zone-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostWeeklyByZoneScalarFieldEnum } from '../cost-weekly-by-zone/cost-weekly-by-zone-scalar-field.enum';

@ArgsType()
export class FindFirstCostWeeklyByZoneOrThrowArgs {

    @Field(() => CostWeeklyByZoneWhereInput, {nullable:true})
    @Type(() => CostWeeklyByZoneWhereInput)
    where?: CostWeeklyByZoneWhereInput;

    @Field(() => [CostWeeklyByZoneOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostWeeklyByZoneOrderByWithRelationInput>;

    @Field(() => CostWeeklyByZoneWhereUniqueInput, {nullable:true})
    cursor?: CostWeeklyByZoneWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CostWeeklyByZoneScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CostWeeklyByZoneScalarFieldEnum>;
}
