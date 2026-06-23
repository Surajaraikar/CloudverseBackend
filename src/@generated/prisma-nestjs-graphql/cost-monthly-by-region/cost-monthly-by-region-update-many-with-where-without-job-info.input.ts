import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByRegionScalarWhereInput } from './cost-monthly-by-region-scalar-where.input';
import { Type } from 'class-transformer';
import { CostMonthlyByRegionUpdateManyMutationInput } from './cost-monthly-by-region-update-many-mutation.input';

@InputType()
export class CostMonthlyByRegionUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => CostMonthlyByRegionScalarWhereInput, {nullable:false})
    @Type(() => CostMonthlyByRegionScalarWhereInput)
    where!: CostMonthlyByRegionScalarWhereInput;

    @Field(() => CostMonthlyByRegionUpdateManyMutationInput, {nullable:false})
    @Type(() => CostMonthlyByRegionUpdateManyMutationInput)
    data!: CostMonthlyByRegionUpdateManyMutationInput;
}
