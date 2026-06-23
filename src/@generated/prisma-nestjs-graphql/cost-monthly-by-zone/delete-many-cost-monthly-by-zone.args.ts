import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByZoneWhereInput } from './cost-monthly-by-zone-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCostMonthlyByZoneArgs {

    @Field(() => CostMonthlyByZoneWhereInput, {nullable:true})
    @Type(() => CostMonthlyByZoneWhereInput)
    where?: CostMonthlyByZoneWhereInput;
}
