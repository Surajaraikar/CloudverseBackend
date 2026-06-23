import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByRegionCreateManyInput } from './cost-weekly-by-region-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCostWeeklyByRegionArgs {

    @Field(() => [CostWeeklyByRegionCreateManyInput], {nullable:false})
    @Type(() => CostWeeklyByRegionCreateManyInput)
    data!: Array<CostWeeklyByRegionCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
