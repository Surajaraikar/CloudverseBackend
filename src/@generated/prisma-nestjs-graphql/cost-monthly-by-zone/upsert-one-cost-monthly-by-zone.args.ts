import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByZoneWhereUniqueInput } from './cost-monthly-by-zone-where-unique.input';
import { Type } from 'class-transformer';
import { CostMonthlyByZoneCreateInput } from './cost-monthly-by-zone-create.input';
import { CostMonthlyByZoneUpdateInput } from './cost-monthly-by-zone-update.input';

@ArgsType()
export class UpsertOneCostMonthlyByZoneArgs {

    @Field(() => CostMonthlyByZoneWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByZoneWhereUniqueInput)
    where!: CostMonthlyByZoneWhereUniqueInput;

    @Field(() => CostMonthlyByZoneCreateInput, {nullable:false})
    @Type(() => CostMonthlyByZoneCreateInput)
    create!: CostMonthlyByZoneCreateInput;

    @Field(() => CostMonthlyByZoneUpdateInput, {nullable:false})
    @Type(() => CostMonthlyByZoneUpdateInput)
    update!: CostMonthlyByZoneUpdateInput;
}
