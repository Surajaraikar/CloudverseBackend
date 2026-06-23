import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RegionMappingWhereInput } from '../region-mapping/region-mapping-where.input';
import { Type } from 'class-transformer';
import { RegionMappingOrderByWithRelationInput } from '../region-mapping/region-mapping-order-by-with-relation.input';
import { RegionMappingWhereUniqueInput } from '../region-mapping/region-mapping-where-unique.input';
import { Int } from '@nestjs/graphql';
import { RegionMappingScalarFieldEnum } from '../region-mapping/region-mapping-scalar-field.enum';

@ArgsType()
export class FindFirstRegionMappingOrThrowArgs {

    @Field(() => RegionMappingWhereInput, {nullable:true})
    @Type(() => RegionMappingWhereInput)
    where?: RegionMappingWhereInput;

    @Field(() => [RegionMappingOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<RegionMappingOrderByWithRelationInput>;

    @Field(() => RegionMappingWhereUniqueInput, {nullable:true})
    cursor?: RegionMappingWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [RegionMappingScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof RegionMappingScalarFieldEnum>;
}
