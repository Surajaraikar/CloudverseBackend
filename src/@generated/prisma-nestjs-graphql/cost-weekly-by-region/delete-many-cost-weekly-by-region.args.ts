import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByRegionWhereInput } from './cost-weekly-by-region-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCostWeeklyByRegionArgs {

    @Field(() => CostWeeklyByRegionWhereInput, {nullable:true})
    @Type(() => CostWeeklyByRegionWhereInput)
    where?: CostWeeklyByRegionWhereInput;
}
