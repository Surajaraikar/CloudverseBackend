import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CloudProvider } from '../prisma/cloud-provider.enum';
import { IntegrationStatus } from '../prisma/integration-status.enum';
import { IntegrationMethod } from '../prisma/integration-method.enum';

@ObjectType()
export class IntegrationMinAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => String, {nullable:true})
    name?: string;

    @Field(() => Int, {nullable:true})
    userId?: number;

    @Field(() => Int, {nullable:true})
    orgId?: number;

    @Field(() => CloudProvider, {nullable:true})
    provider?: keyof typeof CloudProvider;

    @Field(() => IntegrationStatus, {nullable:true})
    status?: keyof typeof IntegrationStatus;

    @Field(() => String, {nullable:true})
    cloudIdentity?: string;

    @Field(() => Boolean, {nullable:true})
    isConnected?: boolean;

    @Field(() => Boolean, {nullable:true})
    isSyncHistorical?: boolean;

    @Field(() => String, {nullable:true})
    message?: string;

    @Field(() => Date, {nullable:true})
    lastSyncedTime?: Date | string;

    @Field(() => IntegrationMethod, {nullable:true})
    integrationMethod?: keyof typeof IntegrationMethod;

    @Field(() => Boolean, {nullable:true})
    isDeleted?: boolean;

    @Field(() => Date, {nullable:true})
    lastConnectionTriggeredAt?: Date | string;

    @Field(() => Int, {nullable:true})
    updatedBy?: number;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}
