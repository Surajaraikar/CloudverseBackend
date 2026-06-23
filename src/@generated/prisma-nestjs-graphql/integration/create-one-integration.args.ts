import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { IntegrationCreateInput } from './integration-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneIntegrationArgs {

    @Field(() => IntegrationCreateInput, {nullable:false})
    @Type(() => IntegrationCreateInput)
    @ValidateNested()
    data!: IntegrationCreateInput;
}
