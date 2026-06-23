import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { IntegrationCreateManyInput } from './integration-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyIntegrationArgs {

    @Field(() => [IntegrationCreateManyInput], {nullable:false})
    @Type(() => IntegrationCreateManyInput)
    data!: Array<IntegrationCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
