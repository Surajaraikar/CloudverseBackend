import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByRegionCreateManyInput } from './cost-monthly-by-region-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCostMonthlyByRegionArgs {

    @Field(() => [CostMonthlyByRegionCreateManyInput], {nullable:false})
    @Type(() => CostMonthlyByRegionCreateManyInput)
    data!: Array<CostMonthlyByRegionCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
