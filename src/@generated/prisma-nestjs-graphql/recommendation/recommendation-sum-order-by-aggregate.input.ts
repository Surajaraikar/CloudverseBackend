import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class RecommendationSumOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    resourceDataId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    potentialSaving?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    durationInSecond?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    jobInfoId?: keyof typeof SortOrder;
}
