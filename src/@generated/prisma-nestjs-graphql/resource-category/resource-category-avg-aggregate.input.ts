import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class ResourceCategoryAvgAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;
}
