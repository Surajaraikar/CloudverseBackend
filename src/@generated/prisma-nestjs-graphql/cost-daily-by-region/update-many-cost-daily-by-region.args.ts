import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByRegionUpdateManyMutationInput } from './cost-daily-by-region-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CostDailyByRegionWhereInput } from './cost-daily-by-region-where.input';

@ArgsType()
export class UpdateManyCostDailyByRegionArgs {

    @Field(() => CostDailyByRegionUpdateManyMutationInput, {nullable:false})
    @Type(() => CostDailyByRegionUpdateManyMutationInput)
    data!: CostDailyByRegionUpdateManyMutationInput;

    @Field(() => CostDailyByRegionWhereInput, {nullable:true})
    @Type(() => CostDailyByRegionWhereInput)
    where?: CostDailyByRegionWhereInput;
}
