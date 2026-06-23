import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RegionMappingCreateInput } from './region-mapping-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneRegionMappingArgs {

    @Field(() => RegionMappingCreateInput, {nullable:false})
    @Type(() => RegionMappingCreateInput)
    @ValidateNested()
    data!: RegionMappingCreateInput;
}
