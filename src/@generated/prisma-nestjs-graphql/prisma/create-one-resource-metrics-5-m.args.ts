import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceMetrics5mCreateInput } from '../resource-metrics-5-m/resource-metrics-5-m-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneResourceMetrics5MArgs {

    @Field(() => ResourceMetrics5mCreateInput, {nullable:false})
    @Type(() => ResourceMetrics5mCreateInput)
    @ValidateNested()
    data!: ResourceMetrics5mCreateInput;
}
