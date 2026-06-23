import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { IntegrationUpdateManyMutationInput } from './integration-update-many-mutation.input';
import { Type } from 'class-transformer';
import { IntegrationWhereInput } from './integration-where.input';

@ArgsType()
export class UpdateManyIntegrationArgs {

    @Field(() => IntegrationUpdateManyMutationInput, {nullable:false})
    @Type(() => IntegrationUpdateManyMutationInput)
    data!: IntegrationUpdateManyMutationInput;

    @Field(() => IntegrationWhereInput, {nullable:true})
    @Type(() => IntegrationWhereInput)
    where?: IntegrationWhereInput;
}
