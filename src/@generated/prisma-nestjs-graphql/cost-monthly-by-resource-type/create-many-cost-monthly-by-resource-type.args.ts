import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByResourceTypeCreateManyInput } from './cost-monthly-by-resource-type-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCostMonthlyByResourceTypeArgs {

    @Field(() => [CostMonthlyByResourceTypeCreateManyInput], {nullable:false})
    @Type(() => CostMonthlyByResourceTypeCreateManyInput)
    data!: Array<CostMonthlyByResourceTypeCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
