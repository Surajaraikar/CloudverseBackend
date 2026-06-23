import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class ResourceCategorySumAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;
}
