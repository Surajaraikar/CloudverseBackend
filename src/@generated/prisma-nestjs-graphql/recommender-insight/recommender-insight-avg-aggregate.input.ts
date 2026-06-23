import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class RecommenderInsightAvgAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    resourceDataId?: true;

    @Field(() => Boolean, {nullable:true})
    jobInfoId?: true;
}
