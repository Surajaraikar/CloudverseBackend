import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class ResourceDataCountAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    cloudId?: true;

    @Field(() => Boolean, {nullable:true})
    name?: true;

    @Field(() => Boolean, {nullable:true})
    jobInfoId?: true;

    @Field(() => Boolean, {nullable:true})
    variant?: true;

    @Field(() => Boolean, {nullable:true})
    isDeleted?: true;

    @Field(() => Boolean, {nullable:true})
    resourceState?: true;

    @Field(() => Boolean, {nullable:true})
    resourceCreatedTime?: true;

    @Field(() => Boolean, {nullable:true})
    regionId?: true;

    @Field(() => Boolean, {nullable:true})
    zoneId?: true;

    @Field(() => Boolean, {nullable:true})
    createdBy?: true;

    @Field(() => Boolean, {nullable:true})
    updatedBy?: true;

    @Field(() => Boolean, {nullable:true})
    createdAt?: true;

    @Field(() => Boolean, {nullable:true})
    updatedAt?: true;

    @Field(() => Boolean, {nullable:true})
    accruedCost?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
