import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutResourceTypeInput } from './job-info-create-without-resource-type.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutResourceTypeInput } from './job-info-create-or-connect-without-resource-type.input';
import { JobInfoCreateManyResourceTypeInputEnvelope } from './job-info-create-many-resource-type-input-envelope.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoUncheckedCreateNestedManyWithoutResourceTypeInput {

    @Field(() => [JobInfoCreateWithoutResourceTypeInput], {nullable:true})
    @Type(() => JobInfoCreateWithoutResourceTypeInput)
    create?: Array<JobInfoCreateWithoutResourceTypeInput>;

    @Field(() => [JobInfoCreateOrConnectWithoutResourceTypeInput], {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutResourceTypeInput)
    connectOrCreate?: Array<JobInfoCreateOrConnectWithoutResourceTypeInput>;

    @Field(() => JobInfoCreateManyResourceTypeInputEnvelope, {nullable:true})
    @Type(() => JobInfoCreateManyResourceTypeInputEnvelope)
    createMany?: JobInfoCreateManyResourceTypeInputEnvelope;

    @Field(() => [JobInfoWhereUniqueInput], {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: Array<JobInfoWhereUniqueInput>;
}
