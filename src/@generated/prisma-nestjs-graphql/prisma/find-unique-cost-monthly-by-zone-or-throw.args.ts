import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByZoneWhereUniqueInput } from '../cost-monthly-by-zone/cost-monthly-by-zone-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCostMonthlyByZoneOrThrowArgs {

    @Field(() => CostMonthlyByZoneWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByZoneWhereUniqueInput)
    where!: CostMonthlyByZoneWhereUniqueInput;
}
