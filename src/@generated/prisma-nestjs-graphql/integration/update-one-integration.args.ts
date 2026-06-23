import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { IntegrationUpdateInput } from './integration-update.input';
import { Type } from 'class-transformer';
import { IntegrationWhereUniqueInput } from './integration-where-unique.input';

@ArgsType()
export class UpdateOneIntegrationArgs {

    @Field(() => IntegrationUpdateInput, {nullable:false})
    @Type(() => IntegrationUpdateInput)
    data!: IntegrationUpdateInput;

    @Field(() => IntegrationWhereUniqueInput, {nullable:false})
    @Type(() => IntegrationWhereUniqueInput)
    where!: IntegrationWhereUniqueInput;
}
