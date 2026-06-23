import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByZoneCreateManyInput } from './cost-weekly-by-zone-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCostWeeklyByZoneArgs {

    @Field(() => [CostWeeklyByZoneCreateManyInput], {nullable:false})
    @Type(() => CostWeeklyByZoneCreateManyInput)
    data!: Array<CostWeeklyByZoneCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
