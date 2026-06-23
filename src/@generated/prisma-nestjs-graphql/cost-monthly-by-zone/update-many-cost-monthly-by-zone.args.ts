import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByZoneUpdateManyMutationInput } from './cost-monthly-by-zone-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CostMonthlyByZoneWhereInput } from './cost-monthly-by-zone-where.input';

@ArgsType()
export class UpdateManyCostMonthlyByZoneArgs {

    @Field(() => CostMonthlyByZoneUpdateManyMutationInput, {nullable:false})
    @Type(() => CostMonthlyByZoneUpdateManyMutationInput)
    data!: CostMonthlyByZoneUpdateManyMutationInput;

    @Field(() => CostMonthlyByZoneWhereInput, {nullable:true})
    @Type(() => CostMonthlyByZoneWhereInput)
    where?: CostMonthlyByZoneWhereInput;
}
