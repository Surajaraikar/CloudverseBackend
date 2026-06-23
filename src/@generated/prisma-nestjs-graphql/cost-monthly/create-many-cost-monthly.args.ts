import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyCreateManyInput } from './cost-monthly-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCostMonthlyArgs {

    @Field(() => [CostMonthlyCreateManyInput], {nullable:false})
    @Type(() => CostMonthlyCreateManyInput)
    data!: Array<CostMonthlyCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
