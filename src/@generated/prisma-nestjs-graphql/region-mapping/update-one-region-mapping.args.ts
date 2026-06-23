import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RegionMappingUpdateInput } from './region-mapping-update.input';
import { Type } from 'class-transformer';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';

@ArgsType()
export class UpdateOneRegionMappingArgs {

    @Field(() => RegionMappingUpdateInput, {nullable:false})
    @Type(() => RegionMappingUpdateInput)
    data!: RegionMappingUpdateInput;

    @Field(() => RegionMappingWhereUniqueInput, {nullable:false})
    @Type(() => RegionMappingWhereUniqueInput)
    where!: RegionMappingWhereUniqueInput;
}
