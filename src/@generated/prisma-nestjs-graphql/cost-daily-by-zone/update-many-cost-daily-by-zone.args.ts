import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByZoneUpdateManyMutationInput } from './cost-daily-by-zone-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CostDailyByZoneWhereInput } from './cost-daily-by-zone-where.input';

@ArgsType()
export class UpdateManyCostDailyByZoneArgs {

    @Field(() => CostDailyByZoneUpdateManyMutationInput, {nullable:false})
    @Type(() => CostDailyByZoneUpdateManyMutationInput)
    data!: CostDailyByZoneUpdateManyMutationInput;

    @Field(() => CostDailyByZoneWhereInput, {nullable:true})
    @Type(() => CostDailyByZoneWhereInput)
    where?: CostDailyByZoneWhereInput;
}
