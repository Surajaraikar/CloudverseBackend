import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyWhereInput } from '../cost-weekly/cost-weekly-where.input';
import { Type } from 'class-transformer';
import { CostWeeklyOrderByWithRelationInput } from '../cost-weekly/cost-weekly-order-by-with-relation.input';
import { CostWeeklyWhereUniqueInput } from '../cost-weekly/cost-weekly-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostWeeklyScalarFieldEnum } from '../cost-weekly/cost-weekly-scalar-field.enum';

@ArgsType()
export class FindFirstCostWeeklyOrThrowArgs {

    @Field(() => CostWeeklyWhereInput, {nullable:true})
    @Type(() => CostWeeklyWhereInput)
    where?: CostWeeklyWhereInput;

    @Field(() => [CostWeeklyOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostWeeklyOrderByWithRelationInput>;

    @Field(() => CostWeeklyWhereUniqueInput, {nullable:true})
    cursor?: CostWeeklyWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CostWeeklyScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CostWeeklyScalarFieldEnum>;
}
