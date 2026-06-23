import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RegionMappingUpdateManyMutationInput } from './region-mapping-update-many-mutation.input';
import { Type } from 'class-transformer';
import { RegionMappingWhereInput } from './region-mapping-where.input';

@ArgsType()
export class UpdateManyRegionMappingArgs {

    @Field(() => RegionMappingUpdateManyMutationInput, {nullable:false})
    @Type(() => RegionMappingUpdateManyMutationInput)
    data!: RegionMappingUpdateManyMutationInput;

    @Field(() => RegionMappingWhereInput, {nullable:true})
    @Type(() => RegionMappingWhereInput)
    where?: RegionMappingWhereInput;
}
