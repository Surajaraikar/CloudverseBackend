import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByResourceTypeCreateManyInput } from './cost-weekly-by-resource-type-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCostWeeklyByResourceTypeArgs {

    @Field(() => [CostWeeklyByResourceTypeCreateManyInput], {nullable:false})
    @Type(() => CostWeeklyByResourceTypeCreateManyInput)
    data!: Array<CostWeeklyByResourceTypeCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
