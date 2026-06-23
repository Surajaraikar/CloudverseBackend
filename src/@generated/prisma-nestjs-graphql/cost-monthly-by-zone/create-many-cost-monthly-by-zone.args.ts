import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByZoneCreateManyInput } from './cost-monthly-by-zone-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCostMonthlyByZoneArgs {

    @Field(() => [CostMonthlyByZoneCreateManyInput], {nullable:false})
    @Type(() => CostMonthlyByZoneCreateManyInput)
    data!: Array<CostMonthlyByZoneCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
