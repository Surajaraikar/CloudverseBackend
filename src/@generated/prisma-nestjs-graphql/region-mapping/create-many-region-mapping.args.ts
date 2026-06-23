import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RegionMappingCreateManyInput } from './region-mapping-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyRegionMappingArgs {

    @Field(() => [RegionMappingCreateManyInput], {nullable:false})
    @Type(() => RegionMappingCreateManyInput)
    data!: Array<RegionMappingCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
