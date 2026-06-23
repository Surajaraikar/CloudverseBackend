import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { TagMappingWhereInput } from '../tag-mapping/tag-mapping-where.input';
import { Type } from 'class-transformer';
import { TagMappingOrderByWithRelationInput } from '../tag-mapping/tag-mapping-order-by-with-relation.input';
import { TagMappingWhereUniqueInput } from '../tag-mapping/tag-mapping-where-unique.input';
import { Int } from '@nestjs/graphql';
import { TagMappingScalarFieldEnum } from '../tag-mapping/tag-mapping-scalar-field.enum';

@ArgsType()
export class FindFirstTagMappingOrThrowArgs {

    @Field(() => TagMappingWhereInput, {nullable:true})
    @Type(() => TagMappingWhereInput)
    where?: TagMappingWhereInput;

    @Field(() => [TagMappingOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<TagMappingOrderByWithRelationInput>;

    @Field(() => TagMappingWhereUniqueInput, {nullable:true})
    cursor?: TagMappingWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [TagMappingScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof TagMappingScalarFieldEnum>;
}
