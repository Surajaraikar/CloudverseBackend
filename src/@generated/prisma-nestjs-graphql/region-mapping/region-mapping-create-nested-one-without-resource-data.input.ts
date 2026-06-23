import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingCreateWithoutResourceDataInput } from './region-mapping-create-without-resource-data.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateOrConnectWithoutResourceDataInput } from './region-mapping-create-or-connect-without-resource-data.input';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';

@InputType()
export class RegionMappingCreateNestedOneWithoutResourceDataInput {

    @Field(() => RegionMappingCreateWithoutResourceDataInput, {nullable:true})
    @Type(() => RegionMappingCreateWithoutResourceDataInput)
    create?: RegionMappingCreateWithoutResourceDataInput;

    @Field(() => RegionMappingCreateOrConnectWithoutResourceDataInput, {nullable:true})
    @Type(() => RegionMappingCreateOrConnectWithoutResourceDataInput)
    connectOrCreate?: RegionMappingCreateOrConnectWithoutResourceDataInput;

    @Field(() => RegionMappingWhereUniqueInput, {nullable:true})
    @Type(() => RegionMappingWhereUniqueInput)
    connect?: RegionMappingWhereUniqueInput;
}
