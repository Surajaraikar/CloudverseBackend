import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { Int } from '@nestjs/graphql';
import { HideField } from '@nestjs/graphql';
import { CloudProvider } from '../prisma/cloud-provider.enum';
import { IntegrationStatus } from '../prisma/integration-status.enum';
import { GraphQLJSON } from 'graphql-type-json';
import { IntegrationMethod } from '../prisma/integration-method.enum';
import { JobInfoCreateNestedManyWithoutIntegrationInput } from '../job-info/job-info-create-nested-many-without-integration.input';
import { StatisticDailyCreateNestedManyWithoutIntegrationInput } from '../statistic-daily/statistic-daily-create-nested-many-without-integration.input';

@InputType()
export class IntegrationCreateInput {

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    @Validator.MinLength(10)
    @Validator.MaxLength(80)
    name!: string;

    @HideField()
    userId!: number;

    @HideField()
    orgId!: number;

    @Field(() => CloudProvider, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsEnum(CloudProvider)
    provider!: keyof typeof CloudProvider;

    @HideField()
    status?: keyof typeof IntegrationStatus;

    @HideField()
    cloudIdentity?: string;

    @HideField()
    variant?: any;

    @HideField()
    credentials?: any;

    @HideField()
    isConnected?: boolean;

    @HideField()
    isSyncHistorical?: boolean;

    @HideField()
    message?: string;

    @HideField()
    lastSyncedTime?: Date | string;

    @Field(() => IntegrationMethod, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsEnum(IntegrationMethod)
    integrationMethod!: keyof typeof IntegrationMethod;

    @HideField()
    isDeleted?: boolean;

    @HideField()
    lastConnectionTriggeredAt?: Date | string;

    @HideField()
    updatedBy?: number;

    @HideField()
    createdAt?: Date | string;

    @HideField()
    updatedAt?: Date | string;

    @Field(() => JobInfoCreateNestedManyWithoutIntegrationInput, {nullable:true})
    jobInfo?: JobInfoCreateNestedManyWithoutIntegrationInput;

    @Field(() => StatisticDailyCreateNestedManyWithoutIntegrationInput, {nullable:true})
    StatisticDaily?: StatisticDailyCreateNestedManyWithoutIntegrationInput;
}
