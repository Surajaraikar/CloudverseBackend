import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByZoneScalarWhereInput } from './cost-daily-by-zone-scalar-where.input';
import { Type } from 'class-transformer';
import { CostDailyByZoneUpdateManyMutationInput } from './cost-daily-by-zone-update-many-mutation.input';

@InputType()
export class CostDailyByZoneUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => CostDailyByZoneScalarWhereInput, {nullable:false})
    @Type(() => CostDailyByZoneScalarWhereInput)
    where!: CostDailyByZoneScalarWhereInput;

    @Field(() => CostDailyByZoneUpdateManyMutationInput, {nullable:false})
    @Type(() => CostDailyByZoneUpdateManyMutationInput)
    data!: CostDailyByZoneUpdateManyMutationInput;
}
