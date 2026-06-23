import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { JobInfoCreateInput } from './job-info-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneJobInfoArgs {

    @Field(() => JobInfoCreateInput, {nullable:false})
    @Type(() => JobInfoCreateInput)
    @ValidateNested()
    data!: JobInfoCreateInput;
}
