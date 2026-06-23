import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFilter } from '../prisma/int-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { HideField } from '@nestjs/graphql';

@InputType()
export class TagMappingScalarWhereInput {

    @Field(() => [TagMappingScalarWhereInput], {nullable:true})
    AND?: Array<TagMappingScalarWhereInput>;

    @Field(() => [TagMappingScalarWhereInput], {nullable:true})
    OR?: Array<TagMappingScalarWhereInput>;

    @Field(() => [TagMappingScalarWhereInput], {nullable:true})
    NOT?: Array<TagMappingScalarWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    id?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    resourceDataId?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    tagId?: IntFilter;

    @HideField()
    createdAt?: DateTimeFilter;

    @HideField()
    updatedAt?: DateTimeFilter;
}
