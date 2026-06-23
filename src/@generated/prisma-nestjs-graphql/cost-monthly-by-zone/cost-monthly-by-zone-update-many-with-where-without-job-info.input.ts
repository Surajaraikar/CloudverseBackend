import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByZoneScalarWhereInput } from './cost-monthly-by-zone-scalar-where.input';
import { Type } from 'class-transformer';
import { CostMonthlyByZoneUpdateManyMutationInput } from './cost-monthly-by-zone-update-many-mutation.input';

@InputType()
export class CostMonthlyByZoneUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => CostMonthlyByZoneScalarWhereInput, {nullable:false})
    @Type(() => CostMonthlyByZoneScalarWhereInput)
    where!: CostMonthlyByZoneScalarWhereInput;

    @Field(() => CostMonthlyByZoneUpdateManyMutationInput, {nullable:false})
    @Type(() => CostMonthlyByZoneUpdateManyMutationInput)
    data!: CostMonthlyByZoneUpdateManyMutationInput;
}
