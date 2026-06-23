import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataCreateManyJobInfoInput } from './resource-data-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class ResourceDataCreateManyJobInfoInputEnvelope {

    @Field(() => [ResourceDataCreateManyJobInfoInput], {nullable:false})
    @Type(() => ResourceDataCreateManyJobInfoInput)
    data!: Array<ResourceDataCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
