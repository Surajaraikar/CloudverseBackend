import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByZoneScalarWhereInput } from './cost-weekly-by-zone-scalar-where.input';
import { Type } from 'class-transformer';
import { CostWeeklyByZoneUpdateManyMutationInput } from './cost-weekly-by-zone-update-many-mutation.input';

@InputType()
export class CostWeeklyByZoneUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => CostWeeklyByZoneScalarWhereInput, {nullable:false})
    @Type(() => CostWeeklyByZoneScalarWhereInput)
    where!: CostWeeklyByZoneScalarWhereInput;

    @Field(() => CostWeeklyByZoneUpdateManyMutationInput, {nullable:false})
    @Type(() => CostWeeklyByZoneUpdateManyMutationInput)
    data!: CostWeeklyByZoneUpdateManyMutationInput;
}
