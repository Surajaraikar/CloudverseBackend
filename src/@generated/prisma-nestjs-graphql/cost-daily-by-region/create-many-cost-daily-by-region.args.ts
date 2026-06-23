import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByRegionCreateManyInput } from './cost-daily-by-region-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCostDailyByRegionArgs {

    @Field(() => [CostDailyByRegionCreateManyInput], {nullable:false})
    @Type(() => CostDailyByRegionCreateManyInput)
    data!: Array<CostDailyByRegionCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
