import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { CloudProvider } from '../prisma/cloud-provider.enum';
import { IntegrationStatus } from '../prisma/integration-status.enum';
import { GraphQLJSON } from 'graphql-type-json';
import { IntegrationMethod } from '../prisma/integration-method.enum';
import { JobInfoUncheckedCreateNestedManyWithoutIntegrationInput } from '../job-info/job-info-unchecked-create-nested-many-without-integration.input';
import { StatisticDailyUncheckedCreateNestedManyWithoutIntegrationInput } from '../statistic-daily/statistic-daily-unchecked-create-nested-many-without-integration.input';

@InputType()
export class IntegrationUncheckedCreateInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    @Validator.MinLength(10)
    @Validator.MaxLength(80)
    name!: string;

    @Field(() => Int, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsNumber()
    userId!: number;

    @Field(() => Int, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsNumber()
    orgId!: number;

    @Field(() => CloudProvider, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsEnum(CloudProvider)
    provider!: keyof typeof CloudProvider;

    @Field(() => IntegrationStatus, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsEnum(IntegrationStatus)
    status?: keyof typeof IntegrationStatus;

    @Field(() => String, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsString()
    cloudIdentity?: string;

    @Field(() => GraphQLJSON, {nullable:true})
    @Validator.IsOptional()
    variant?: any;

    @Field(() => GraphQLJSON, {nullable:true})
    @Validator.IsOptional()
    credentials?: any;

    @Field(() => Boolean, {nullable:true})
    @Validator.IsBoolean()
    @Validator.IsOptional()
    isConnected?: boolean;

    @Field(() => Boolean, {nullable:true})
    @Validator.IsBoolean()
    @Validator.IsOptional()
    isSyncHistorical?: boolean;

    @Field(() => String, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsString()
    message?: string;

    @Field(() => Date, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsDate()
    lastSyncedTime?: Date | string;

    @Field(() => IntegrationMethod, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsEnum(IntegrationMethod)
    integrationMethod!: keyof typeof IntegrationMethod;

    @Field(() => Boolean, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsBoolean()
    isDeleted?: boolean;

    @Field(() => Date, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsDate()
    lastConnectionTriggeredAt?: Date | string;

    @Field(() => Int, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsNumber()
    updatedBy?: number;

    @Field(() => Date, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsDate()
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsDate()
    updatedAt?: Date | string;

    @Field(() => JobInfoUncheckedCreateNestedManyWithoutIntegrationInput, {nullable:true})
    jobInfo?: JobInfoUncheckedCreateNestedManyWithoutIntegrationInput;

    @Field(() => StatisticDailyUncheckedCreateNestedManyWithoutIntegrationInput, {nullable:true})
    StatisticDaily?: StatisticDailyUncheckedCreateNestedManyWithoutIntegrationInput;
}
