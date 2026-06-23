import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByRegionUpdateManyMutationInput } from './cost-weekly-by-region-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CostWeeklyByRegionWhereInput } from './cost-weekly-by-region-where.input';

@ArgsType()
export class UpdateManyCostWeeklyByRegionArgs {

    @Field(() => CostWeeklyByRegionUpdateManyMutationInput, {nullable:false})
    @Type(() => CostWeeklyByRegionUpdateManyMutationInput)
    data!: CostWeeklyByRegionUpdateManyMutationInput;

    @Field(() => CostWeeklyByRegionWhereInput, {nullable:true})
    @Type(() => CostWeeklyByRegionWhereInput)
    where?: CostWeeklyByRegionWhereInput;
}
