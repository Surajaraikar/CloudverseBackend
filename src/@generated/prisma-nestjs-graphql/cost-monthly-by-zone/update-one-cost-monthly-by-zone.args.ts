import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByZoneUpdateInput } from './cost-monthly-by-zone-update.input';
import { Type } from 'class-transformer';
import { CostMonthlyByZoneWhereUniqueInput } from './cost-monthly-by-zone-where-unique.input';

@ArgsType()
export class UpdateOneCostMonthlyByZoneArgs {

    @Field(() => CostMonthlyByZoneUpdateInput, {nullable:false})
    @Type(() => CostMonthlyByZoneUpdateInput)
    data!: CostMonthlyByZoneUpdateInput;

    @Field(() => CostMonthlyByZoneWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByZoneWhereUniqueInput)
    where!: CostMonthlyByZoneWhereUniqueInput;
}
