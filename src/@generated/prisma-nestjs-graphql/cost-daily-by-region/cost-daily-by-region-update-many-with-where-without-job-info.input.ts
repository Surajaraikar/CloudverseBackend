import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByRegionScalarWhereInput } from './cost-daily-by-region-scalar-where.input';
import { Type } from 'class-transformer';
import { CostDailyByRegionUpdateManyMutationInput } from './cost-daily-by-region-update-many-mutation.input';

@InputType()
export class CostDailyByRegionUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => CostDailyByRegionScalarWhereInput, {nullable:false})
    @Type(() => CostDailyByRegionScalarWhereInput)
    where!: CostDailyByRegionScalarWhereInput;

    @Field(() => CostDailyByRegionUpdateManyMutationInput, {nullable:false})
    @Type(() => CostDailyByRegionUpdateManyMutationInput)
    data!: CostDailyByRegionUpdateManyMutationInput;
}
