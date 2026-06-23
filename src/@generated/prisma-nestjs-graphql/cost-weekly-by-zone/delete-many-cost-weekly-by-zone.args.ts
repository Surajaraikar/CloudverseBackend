import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByZoneWhereInput } from './cost-weekly-by-zone-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCostWeeklyByZoneArgs {

    @Field(() => CostWeeklyByZoneWhereInput, {nullable:true})
    @Type(() => CostWeeklyByZoneWhereInput)
    where?: CostWeeklyByZoneWhereInput;
}
