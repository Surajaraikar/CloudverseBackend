import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class RegionMappingAvgAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;
}
