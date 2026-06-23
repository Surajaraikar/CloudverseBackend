import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { IntegrationWhereUniqueInput } from './integration-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueIntegrationArgs {

    @Field(() => IntegrationWhereUniqueInput, {nullable:false})
    @Type(() => IntegrationWhereUniqueInput)
    where!: IntegrationWhereUniqueInput;
}
