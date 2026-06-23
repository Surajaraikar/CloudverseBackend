import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyCreateManyInput } from './cost-weekly-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCostWeeklyArgs {

    @Field(() => [CostWeeklyCreateManyInput], {nullable:false})
    @Type(() => CostWeeklyCreateManyInput)
    data!: Array<CostWeeklyCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
