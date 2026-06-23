import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationWhereInput } from './integration-where.input';

@InputType()
export class IntegrationRelationFilter {

    @Field(() => IntegrationWhereInput, {nullable:true})
    is?: IntegrationWhereInput;

    @Field(() => IntegrationWhereInput, {nullable:true})
    isNot?: IntegrationWhereInput;
}
