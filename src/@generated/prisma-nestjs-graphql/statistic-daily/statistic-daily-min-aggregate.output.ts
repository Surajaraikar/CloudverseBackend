import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { StatisticalTypeEnum } from '../prisma/statistical-type.enum';
import { CloudProvider } from '../prisma/cloud-provider.enum';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class StatisticDailyMinAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Date, {nullable:true})
    date?: Date | string;

    @Field(() => StatisticalTypeEnum, {nullable:true})
    type?: keyof typeof StatisticalTypeEnum;

    @Field(() => CloudProvider, {nullable:true})
    provider?: keyof typeof CloudProvider;

    @Field(() => Float, {nullable:true})
    value?: number;

    @Field(() => String, {nullable:true})
    unit?: string;

    @Field(() => Int, {nullable:true})
    jobInfoId?: number;

    @Field(() => Int, {nullable:true})
    integrationId?: number;

    @Field(() => Boolean, {nullable:true})
    isDeleted?: boolean;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}
