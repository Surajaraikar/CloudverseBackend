import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateManyResourceTypeInput } from './job-info-create-many-resource-type.input';
import { Type } from 'class-transformer';

@InputType()
export class JobInfoCreateManyResourceTypeInputEnvelope {

    @Field(() => [JobInfoCreateManyResourceTypeInput], {nullable:false})
    @Type(() => JobInfoCreateManyResourceTypeInput)
    data!: Array<JobInfoCreateManyResourceTypeInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
