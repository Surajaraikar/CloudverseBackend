import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingCreateWithoutResourceDataInput } from './region-mapping-create-without-resource-data.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateOrConnectWithoutResourceDataInput } from './region-mapping-create-or-connect-without-resource-data.input';
import { RegionMappingUpsertWithoutResourceDataInput } from './region-mapping-upsert-without-resource-data.input';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';
import { RegionMappingUpdateWithoutResourceDataInput } from './region-mapping-update-without-resource-data.input';

@InputType()
export class RegionMappingUpdateOneWithoutResourceDataNestedInput {

    @Field(() => RegionMappingCreateWithoutResourceDataInput, {nullable:true})
    @Type(() => RegionMappingCreateWithoutResourceDataInput)
    create?: RegionMappingCreateWithoutResourceDataInput;

    @Field(() => RegionMappingCreateOrConnectWithoutResourceDataInput, {nullable:true})
    @Type(() => RegionMappingCreateOrConnectWithoutResourceDataInput)
    connectOrCreate?: RegionMappingCreateOrConnectWithoutResourceDataInput;

    @Field(() => RegionMappingUpsertWithoutResourceDataInput, {nullable:true})
    @Type(() => RegionMappingUpsertWithoutResourceDataInput)
    upsert?: RegionMappingUpsertWithoutResourceDataInput;

    @Field(() => Boolean, {nullable:true})
    disconnect?: boolean;

    @Field(() => Boolean, {nullable:true})
    delete?: boolean;

    @Field(() => RegionMappingWhereUniqueInput, {nullable:true})
    @Type(() => RegionMappingWhereUniqueInput)
    connect?: RegionMappingWhereUniqueInput;

    @Field(() => RegionMappingUpdateWithoutResourceDataInput, {nullable:true})
    @Type(() => RegionMappingUpdateWithoutResourceDataInput)
    update?: RegionMappingUpdateWithoutResourceDataInput;
}
