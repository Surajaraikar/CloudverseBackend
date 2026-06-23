import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class JobInfoSumOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    resourceTypeId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    integrationId?: keyof typeof SortOrder;
}
