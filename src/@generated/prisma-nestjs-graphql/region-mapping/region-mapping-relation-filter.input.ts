import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingWhereInput } from './region-mapping-where.input';

@InputType()
export class RegionMappingRelationFilter {

    @Field(() => RegionMappingWhereInput, {nullable:true})
    is?: RegionMappingWhereInput;

    @Field(() => RegionMappingWhereInput, {nullable:true})
    isNot?: RegionMappingWhereInput;
}
