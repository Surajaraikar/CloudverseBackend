import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { RegionMappingUQ_RegionMapping_RegionId_ProviderCompoundUniqueInput } from './region-mapping-uq-region-mapping-region-id-provider-compound-unique.input';

@InputType()
export class RegionMappingWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => String, {nullable:true})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    regionId?: string;

    @Field(() => RegionMappingUQ_RegionMapping_RegionId_ProviderCompoundUniqueInput, {nullable:true})
    UQ_RegionMapping_RegionId_Provider?: RegionMappingUQ_RegionMapping_RegionId_ProviderCompoundUniqueInput;
}
