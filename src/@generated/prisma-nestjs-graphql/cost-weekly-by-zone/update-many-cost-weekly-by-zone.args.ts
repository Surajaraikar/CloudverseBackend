import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByZoneUpdateManyMutationInput } from './cost-weekly-by-zone-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CostWeeklyByZoneWhereInput } from './cost-weekly-by-zone-where.input';

@ArgsType()
export class UpdateManyCostWeeklyByZoneArgs {

    @Field(() => CostWeeklyByZoneUpdateManyMutationInput, {nullable:false})
    @Type(() => CostWeeklyByZoneUpdateManyMutationInput)
    data!: CostWeeklyByZoneUpdateManyMutationInput;

    @Field(() => CostWeeklyByZoneWhereInput, {nullable:true})
    @Type(() => CostWeeklyByZoneWhereInput)
    where?: CostWeeklyByZoneWhereInput;
}
