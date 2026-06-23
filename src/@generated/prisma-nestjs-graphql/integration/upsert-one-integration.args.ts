import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { IntegrationWhereUniqueInput } from './integration-where-unique.input';
import { Type } from 'class-transformer';
import { IntegrationCreateInput } from './integration-create.input';
import { IntegrationUpdateInput } from './integration-update.input';

@ArgsType()
export class UpsertOneIntegrationArgs {

    @Field(() => IntegrationWhereUniqueInput, {nullable:false})
    @Type(() => IntegrationWhereUniqueInput)
    where!: IntegrationWhereUniqueInput;

    @Field(() => IntegrationCreateInput, {nullable:false})
    @Type(() => IntegrationCreateInput)
    create!: IntegrationCreateInput;

    @Field(() => IntegrationUpdateInput, {nullable:false})
    @Type(() => IntegrationUpdateInput)
    update!: IntegrationUpdateInput;
}
