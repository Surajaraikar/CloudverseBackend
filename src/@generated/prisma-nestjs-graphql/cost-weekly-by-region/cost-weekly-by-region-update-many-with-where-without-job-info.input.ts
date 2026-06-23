import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByRegionScalarWhereInput } from './cost-weekly-by-region-scalar-where.input';
import { Type } from 'class-transformer';
import { CostWeeklyByRegionUpdateManyMutationInput } from './cost-weekly-by-region-update-many-mutation.input';

@InputType()
export class CostWeeklyByRegionUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => CostWeeklyByRegionScalarWhereInput, {nullable:false})
    @Type(() => CostWeeklyByRegionScalarWhereInput)
    where!: CostWeeklyByRegionScalarWhereInput;

    @Field(() => CostWeeklyByRegionUpdateManyMutationInput, {nullable:false})
    @Type(() => CostWeeklyByRegionUpdateManyMutationInput)
    data!: CostWeeklyByRegionUpdateManyMutationInput;
}
