import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByResourceTypeCreateManyInput } from './cost-daily-by-resource-type-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCostDailyByResourceTypeArgs {

    @Field(() => [CostDailyByResourceTypeCreateManyInput], {nullable:false})
    @Type(() => CostDailyByResourceTypeCreateManyInput)
    data!: Array<CostDailyByResourceTypeCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
