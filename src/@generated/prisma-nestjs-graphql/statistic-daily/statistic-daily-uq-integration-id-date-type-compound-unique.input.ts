import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { StatisticalTypeEnum } from '../prisma/statistical-type.enum';

@InputType()
export class StatisticDailyUQ_integrationId_date_typeCompoundUniqueInput {

    @Field(() => Int, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsNumber()
    integrationId!: number;

    @Field(() => Date, {nullable:false})
    @Validator.IsNotEmpty()
    date!: Date | string;

    @Field(() => StatisticalTypeEnum, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsEnum(StatisticalTypeEnum)
    type!: keyof typeof StatisticalTypeEnum;
}
