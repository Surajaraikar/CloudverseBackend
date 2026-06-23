import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateManyIntegrationInput } from './job-info-create-many-integration.input';
import { Type } from 'class-transformer';

@InputType()
export class JobInfoCreateManyIntegrationInputEnvelope {

    @Field(() => [JobInfoCreateManyIntegrationInput], {nullable:false})
    @Type(() => JobInfoCreateManyIntegrationInput)
    data!: Array<JobInfoCreateManyIntegrationInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
