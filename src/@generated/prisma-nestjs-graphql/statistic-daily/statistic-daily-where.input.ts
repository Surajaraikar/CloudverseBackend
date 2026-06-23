import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFilter } from '../prisma/int-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { EnumStatisticalTypeEnumFilter } from '../prisma/enum-statistical-type-enum-filter.input';
import { EnumCloudProviderFilter } from '../prisma/enum-cloud-provider-filter.input';
import { FloatFilter } from '../prisma/float-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { IntegrationRelationFilter } from '../integration/integration-relation-filter.input';

@InputType()
export class StatisticDailyWhereInput {

    @Field(() => [StatisticDailyWhereInput], {nullable:true})
    AND?: Array<StatisticDailyWhereInput>;

    @Field(() => [StatisticDailyWhereInput], {nullable:true})
    OR?: Array<StatisticDailyWhereInput>;

    @Field(() => [StatisticDailyWhereInput], {nullable:true})
    NOT?: Array<StatisticDailyWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    id?: IntFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    date?: DateTimeFilter;

    @Field(() => EnumStatisticalTypeEnumFilter, {nullable:true})
    type?: EnumStatisticalTypeEnumFilter;

    @Field(() => EnumCloudProviderFilter, {nullable:true})
    provider?: EnumCloudProviderFilter;

    @Field(() => FloatFilter, {nullable:true})
    value?: FloatFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    unit?: StringNullableFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    jobInfoId?: IntNullableFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    integrationId?: IntNullableFilter;

    @Field(() => BoolFilter, {nullable:true})
    isDeleted?: BoolFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => IntegrationRelationFilter, {nullable:true})
    integration?: IntegrationRelationFilter;
}
