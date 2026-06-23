import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';
import { HideField } from '@nestjs/graphql';

@InputType()
export class TagMappingScalarWhereWithAggregatesInput {

    @Field(() => [TagMappingScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<TagMappingScalarWhereWithAggregatesInput>;

    @Field(() => [TagMappingScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<TagMappingScalarWhereWithAggregatesInput>;

    @Field(() => [TagMappingScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<TagMappingScalarWhereWithAggregatesInput>;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    id?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    resourceDataId?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    tagId?: IntWithAggregatesFilter;

    @HideField()
    createdAt?: DateTimeWithAggregatesFilter;

    @HideField()
    updatedAt?: DateTimeWithAggregatesFilter;
}
