import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { IntegrationWhereInput } from './integration-where.input';
import { Type } from 'class-transformer';
import { IntegrationOrderByWithRelationInput } from './integration-order-by-with-relation.input';
import { IntegrationWhereUniqueInput } from './integration-where-unique.input';
import { Int } from '@nestjs/graphql';
import { IntegrationScalarFieldEnum } from './integration-scalar-field.enum';

@ArgsType()
export class FindFirstIntegrationArgs {

    @Field(() => IntegrationWhereInput, {nullable:true})
    @Type(() => IntegrationWhereInput)
    where?: IntegrationWhereInput;

    @Field(() => [IntegrationOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<IntegrationOrderByWithRelationInput>;

    @Field(() => IntegrationWhereUniqueInput, {nullable:true})
    cursor?: IntegrationWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [IntegrationScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof IntegrationScalarFieldEnum>;
}
