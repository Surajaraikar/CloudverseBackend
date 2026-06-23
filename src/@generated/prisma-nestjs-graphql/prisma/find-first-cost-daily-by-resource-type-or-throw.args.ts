import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByResourceTypeWhereInput } from '../cost-daily-by-resource-type/cost-daily-by-resource-type-where.input';
import { Type } from 'class-transformer';
import { CostDailyByResourceTypeOrderByWithRelationInput } from '../cost-daily-by-resource-type/cost-daily-by-resource-type-order-by-with-relation.input';
import { CostDailyByResourceTypeWhereUniqueInput } from '../cost-daily-by-resource-type/cost-daily-by-resource-type-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostDailyByResourceTypeScalarFieldEnum } from '../cost-daily-by-resource-type/cost-daily-by-resource-type-scalar-field.enum';

@ArgsType()
export class FindFirstCostDailyByResourceTypeOrThrowArgs {

    @Field(() => CostDailyByResourceTypeWhereInput, {nullable:true})
    @Type(() => CostDailyByResourceTypeWhereInput)
    where?: CostDailyByResourceTypeWhereInput;

    @Field(() => [CostDailyByResourceTypeOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostDailyByResourceTypeOrderByWithRelationInput>;

    @Field(() => CostDailyByResourceTypeWhereUniqueInput, {nullable:true})
    cursor?: CostDailyByResourceTypeWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CostDailyByResourceTypeScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CostDailyByResourceTypeScalarFieldEnum>;
}
