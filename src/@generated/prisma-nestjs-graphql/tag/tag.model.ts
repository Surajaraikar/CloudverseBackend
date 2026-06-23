import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { TagType } from '../prisma/tag-type.enum';
import { TagMapping } from '../tag-mapping/tag-mapping.model';
import { TagCount } from './tag-count.output';

@ObjectType()
export class Tag {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    orgId!: number;

    @Field(() => TagType, {nullable:false})
    type!: keyof typeof TagType;

    @Field(() => String, {nullable:false})
    key!: string;

    @Field(() => String, {nullable:false})
    value!: string;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => Boolean, {nullable:false,defaultValue:false})
    isDeleted!: boolean;

    @Field(() => [TagMapping], {nullable:true})
    tagMapping?: Array<TagMapping>;

    @Field(() => TagCount, {nullable:false})
    _count?: TagCount;
}
