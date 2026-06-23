import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateWithoutResourceDataInput } from './region-mapping-create-without-resource-data.input';

@InputType()
export class RegionMappingCreateOrConnectWithoutResourceDataInput {

    @Field(() => RegionMappingWhereUniqueInput, {nullable:false})
    @Type(() => RegionMappingWhereUniqueInput)
    where!: RegionMappingWhereUniqueInput;

    @Field(() => RegionMappingCreateWithoutResourceDataInput, {nullable:false})
    @Type(() => RegionMappingCreateWithoutResourceDataInput)
    create!: RegionMappingCreateWithoutResourceDataInput;
}
