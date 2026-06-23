import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateInput } from './region-mapping-create.input';
import { RegionMappingUpdateInput } from './region-mapping-update.input';

@ArgsType()
export class UpsertOneRegionMappingArgs {

    @Field(() => RegionMappingWhereUniqueInput, {nullable:false})
    @Type(() => RegionMappingWhereUniqueInput)
    where!: RegionMappingWhereUniqueInput;

    @Field(() => RegionMappingCreateInput, {nullable:false})
    @Type(() => RegionMappingCreateInput)
    create!: RegionMappingCreateInput;

    @Field(() => RegionMappingUpdateInput, {nullable:false})
    @Type(() => RegionMappingUpdateInput)
    update!: RegionMappingUpdateInput;
}
