import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByResourceTypeWhereInput } from '../cost-weekly-by-resource-type/cost-weekly-by-resource-type-where.input';
import { Type } from 'class-transformer';
import { CostWeeklyByResourceTypeOrderByWithRelationInput } from '../cost-weekly-by-resource-type/cost-weekly-by-resource-type-order-by-with-relation.input';
import { CostWeeklyByResourceTypeWhereUniqueInput } from '../cost-weekly-by-resource-type/cost-weekly-by-resource-type-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostWeeklyByResourceTypeScalarFieldEnum } from '../cost-weekly-by-resource-type/cost-weekly-by-resource-type-scalar-field.enum';

@ArgsType()
export class FindFirstCostWeeklyByResourceTypeOrThrowArgs {

    @Field(() => CostWeeklyByResourceTypeWhereInput, {nullable:true})
    @Type(() => CostWeeklyByResourceTypeWhereInput)
    where?: CostWeeklyByResourceTypeWhereInput;

    @Field(() => [CostWeeklyByResourceTypeOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostWeeklyByResourceTypeOrderByWithRelationInput>;

    @Field(() => CostWeeklyByResourceTypeWhereUniqueInput, {nullable:true})
    cursor?: CostWeeklyByResourceTypeWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CostWeeklyByResourceTypeScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CostWeeklyByResourceTypeScalarFieldEnum>;
}
