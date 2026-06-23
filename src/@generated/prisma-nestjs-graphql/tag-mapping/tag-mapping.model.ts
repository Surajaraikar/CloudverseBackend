import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { ResourceData } from '../resource-data/resource-data.model';
import { Tag } from '../tag/tag.model';

@ObjectType()
export class TagMapping {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    resourceDataId!: number;

    @Field(() => ResourceData, {nullable:false})
    resourceData?: ResourceData;

    @Field(() => Int, {nullable:false})
    tagId!: number;

    @Field(() => Tag, {nullable:false})
    tag?: Tag;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;
}
