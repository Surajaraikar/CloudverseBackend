import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataCreateManyRegionInput } from './resource-data-create-many-region.input';
import { Type } from 'class-transformer';

@InputType()
export class ResourceDataCreateManyRegionInputEnvelope {

    @Field(() => [ResourceDataCreateManyRegionInput], {nullable:false})
    @Type(() => ResourceDataCreateManyRegionInput)
    data!: Array<ResourceDataCreateManyRegionInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
