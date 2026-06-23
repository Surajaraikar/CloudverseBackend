import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { HideField } from '@nestjs/graphql';

@InputType()
export class ProductMappingCountAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    resourceDataId?: true;

    @Field(() => Boolean, {nullable:true})
    orgId?: true;

    @Field(() => Boolean, {nullable:true})
    productId?: true;

    @Field(() => Boolean, {nullable:true})
    productName?: true;

    @Field(() => Boolean, {nullable:true})
    assetType?: true;

    @Field(() => Boolean, {nullable:true})
    percentValue?: true;

    @Field(() => Boolean, {nullable:true})
    createdBy?: true;

    @Field(() => Boolean, {nullable:true})
    updatedBy?: true;

    @Field(() => Boolean, {nullable:true})
    createdAt?: true;

    @HideField()
    updatedAt?: true;

    @HideField()
    isDeleted?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
