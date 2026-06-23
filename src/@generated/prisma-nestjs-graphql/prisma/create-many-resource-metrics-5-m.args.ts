import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetrics5mCreateManyInput } from '../resource-metrics-5-m/resource-metrics-5-m-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyResourceMetrics5MArgs {

    @Field(() => [ResourceMetrics5mCreateManyInput], {nullable:false})
    @Type(() => ResourceMetrics5mCreateManyInput)
    data!: Array<ResourceMetrics5mCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
