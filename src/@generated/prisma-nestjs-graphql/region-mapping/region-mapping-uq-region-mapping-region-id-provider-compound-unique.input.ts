import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { CloudProvider } from '../prisma/cloud-provider.enum';

@InputType()
export class RegionMappingUQ_RegionMapping_RegionId_ProviderCompoundUniqueInput {

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    regionId!: string;

    @Field(() => CloudProvider, {nullable:false})
    @Validator.IsNotEmpty()
    provider!: keyof typeof CloudProvider;
}
