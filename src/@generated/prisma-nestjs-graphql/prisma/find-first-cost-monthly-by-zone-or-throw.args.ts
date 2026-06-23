import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByZoneWhereInput } from '../cost-monthly-by-zone/cost-monthly-by-zone-where.input';
import { Type } from 'class-transformer';
import { CostMonthlyByZoneOrderByWithRelationInput } from '../cost-monthly-by-zone/cost-monthly-by-zone-order-by-with-relation.input';
import { CostMonthlyByZoneWhereUniqueInput } from '../cost-monthly-by-zone/cost-monthly-by-zone-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostMonthlyByZoneScalarFieldEnum } from '../cost-monthly-by-zone/cost-monthly-by-zone-scalar-field.enum';

@ArgsType()
export class FindFirstCostMonthlyByZoneOrThrowArgs {

    @Field(() => CostMonthlyByZoneWhereInput, {nullable:true})
    @Type(() => CostMonthlyByZoneWhereInput)
    where?: CostMonthlyByZoneWhereInput;

    @Field(() => [CostMonthlyByZoneOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostMonthlyByZoneOrderByWithRelationInput>;

    @Field(() => CostMonthlyByZoneWhereUniqueInput, {nullable:true})
    cursor?: CostMonthlyByZoneWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CostMonthlyByZoneScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CostMonthlyByZoneScalarFieldEnum>;
}
