import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RegionMappingWhereInput } from './region-mapping-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyRegionMappingArgs {

    @Field(() => RegionMappingWhereInput, {nullable:true})
    @Type(() => RegionMappingWhereInput)
    where?: RegionMappingWhereInput;
}
