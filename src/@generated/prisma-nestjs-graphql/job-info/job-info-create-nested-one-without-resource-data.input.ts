import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutResourceDataInput } from './job-info-create-without-resource-data.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutResourceDataInput } from './job-info-create-or-connect-without-resource-data.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutResourceDataInput {

    @Field(() => JobInfoCreateWithoutResourceDataInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutResourceDataInput)
    create?: JobInfoCreateWithoutResourceDataInput;

    @Field(() => JobInfoCreateOrConnectWithoutResourceDataInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutResourceDataInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutResourceDataInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
