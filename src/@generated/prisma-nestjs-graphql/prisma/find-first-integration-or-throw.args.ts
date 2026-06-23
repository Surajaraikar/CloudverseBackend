import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { IntegrationWhereInput } from '../integration/integration-where.input';
import { Type } from 'class-transformer';
import { IntegrationOrderByWithRelationInput } from '../integration/integration-order-by-with-relation.input';
import { IntegrationWhereUniqueInput } from '../integration/integration-where-unique.input';
import { Int } from '@nestjs/graphql';
import { IntegrationScalarFieldEnum } from '../integration/integration-scalar-field.enum';

@ArgsType()
export class FindFirstIntegrationOrThrowArgs {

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
