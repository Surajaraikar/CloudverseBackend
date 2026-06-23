import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RegionMappingWhereUniqueInput } from '../region-mapping/region-mapping-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueRegionMappingOrThrowArgs {

    @Field(() => RegionMappingWhereUniqueInput, {nullable:false})
    @Type(() => RegionMappingWhereUniqueInput)
    where!: RegionMappingWhereUniqueInput;
}
