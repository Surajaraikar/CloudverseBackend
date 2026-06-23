import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyWhereInput } from '../cost-daily/cost-daily-where.input';
import { Type } from 'class-transformer';
import { CostDailyOrderByWithRelationInput } from '../cost-daily/cost-daily-order-by-with-relation.input';
import { CostDailyWhereUniqueInput } from '../cost-daily/cost-daily-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostDailyScalarFieldEnum } from '../cost-daily/cost-daily-scalar-field.enum';

@ArgsType()
export class FindFirstCostDailyOrThrowArgs {

    @Field(() => CostDailyWhereInput, {nullable:true})
    @Type(() => CostDailyWhereInput)
    where?: CostDailyWhereInput;

    @Field(() => [CostDailyOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostDailyOrderByWithRelationInput>;

    @Field(() => CostDailyWhereUniqueInput, {nullable:true})
    cursor?: CostDailyWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CostDailyScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CostDailyScalarFieldEnum>;
}
