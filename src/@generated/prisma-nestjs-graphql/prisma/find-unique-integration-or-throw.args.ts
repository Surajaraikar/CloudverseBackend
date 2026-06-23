import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { IntegrationWhereUniqueInput } from '../integration/integration-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueIntegrationOrThrowArgs {

    @Field(() => IntegrationWhereUniqueInput, {nullable:false})
    @Type(() => IntegrationWhereUniqueInput)
    where!: IntegrationWhereUniqueInput;
}
