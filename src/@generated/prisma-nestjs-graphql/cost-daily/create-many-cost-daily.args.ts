import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyCreateManyInput } from './cost-daily-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCostDailyArgs {

    @Field(() => [CostDailyCreateManyInput], {nullable:false})
    @Type(() => CostDailyCreateManyInput)
    data!: Array<CostDailyCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
