import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByRegionUpdateManyMutationInput } from './cost-monthly-by-region-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CostMonthlyByRegionWhereInput } from './cost-monthly-by-region-where.input';

@ArgsType()
export class UpdateManyCostMonthlyByRegionArgs {

    @Field(() => CostMonthlyByRegionUpdateManyMutationInput, {nullable:false})
    @Type(() => CostMonthlyByRegionUpdateManyMutationInput)
    data!: CostMonthlyByRegionUpdateManyMutationInput;

    @Field(() => CostMonthlyByRegionWhereInput, {nullable:true})
    @Type(() => CostMonthlyByRegionWhereInput)
    where?: CostMonthlyByRegionWhereInput;
}
