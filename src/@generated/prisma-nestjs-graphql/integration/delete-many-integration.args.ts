import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { IntegrationWhereInput } from './integration-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyIntegrationArgs {

    @Field(() => IntegrationWhereInput, {nullable:true})
    @Type(() => IntegrationWhereInput)
    where?: IntegrationWhereInput;
}
