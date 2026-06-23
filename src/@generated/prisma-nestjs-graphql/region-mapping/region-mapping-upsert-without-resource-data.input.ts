import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingUpdateWithoutResourceDataInput } from './region-mapping-update-without-resource-data.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateWithoutResourceDataInput } from './region-mapping-create-without-resource-data.input';

@InputType()
export class RegionMappingUpsertWithoutResourceDataInput {

    @Field(() => RegionMappingUpdateWithoutResourceDataInput, {nullable:false})
    @Type(() => RegionMappingUpdateWithoutResourceDataInput)
    update!: RegionMappingUpdateWithoutResourceDataInput;

    @Field(() => RegionMappingCreateWithoutResourceDataInput, {nullable:false})
    @Type(() => RegionMappingCreateWithoutResourceDataInput)
    create!: RegionMappingCreateWithoutResourceDataInput;
}
