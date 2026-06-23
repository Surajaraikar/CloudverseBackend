import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class RecommendationAvgAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    resourceDataId?: true;

    @Field(() => Boolean, {nullable:true})
    potentialSaving?: true;

    @Field(() => Boolean, {nullable:true})
    durationInSecond?: true;

    @Field(() => Boolean, {nullable:true})
    jobInfoId?: true;
}
