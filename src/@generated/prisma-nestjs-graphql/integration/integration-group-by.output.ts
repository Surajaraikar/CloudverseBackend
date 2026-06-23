import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CloudProvider } from '../prisma/cloud-provider.enum';
import { IntegrationStatus } from '../prisma/integration-status.enum';
import { GraphQLJSON } from 'graphql-type-json';
import { IntegrationMethod } from '../prisma/integration-method.enum';
import { IntegrationCountAggregate } from './integration-count-aggregate.output';
import { IntegrationAvgAggregate } from './integration-avg-aggregate.output';
import { IntegrationSumAggregate } from './integration-sum-aggregate.output';
import { IntegrationMinAggregate } from './integration-min-aggregate.output';
import { IntegrationMaxAggregate } from './integration-max-aggregate.output';

@ObjectType()
export class IntegrationGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => Int, {nullable:false})
    userId!: number;

    @Field(() => Int, {nullable:false})
    orgId!: number;

    @Field(() => CloudProvider, {nullable:false})
    provider!: keyof typeof CloudProvider;

    @Field(() => IntegrationStatus, {nullable:false})
    status!: keyof typeof IntegrationStatus;

    @Field(() => String, {nullable:true})
    cloudIdentity?: string;

    @Field(() => GraphQLJSON, {nullable:true})
    variant?: any;

    @Field(() => GraphQLJSON, {nullable:true})
    credentials?: any;

    @Field(() => Boolean, {nullable:false})
    isConnected!: boolean;

    @Field(() => Boolean, {nullable:false})
    isSyncHistorical!: boolean;

    @Field(() => String, {nullable:true})
    message?: string;

    @Field(() => Date, {nullable:true})
    lastSyncedTime?: Date | string;

    @Field(() => IntegrationMethod, {nullable:false})
    integrationMethod!: keyof typeof IntegrationMethod;

    @Field(() => Boolean, {nullable:false})
    isDeleted!: boolean;

    @Field(() => Date, {nullable:true})
    lastConnectionTriggeredAt?: Date | string;

    @Field(() => Int, {nullable:true})
    updatedBy?: number;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => IntegrationCountAggregate, {nullable:true})
    _count?: IntegrationCountAggregate;

    @Field(() => IntegrationAvgAggregate, {nullable:true})
    _avg?: IntegrationAvgAggregate;

    @Field(() => IntegrationSumAggregate, {nullable:true})
    _sum?: IntegrationSumAggregate;

    @Field(() => IntegrationMinAggregate, {nullable:true})
    _min?: IntegrationMinAggregate;

    @Field(() => IntegrationMaxAggregate, {nullable:true})
    _max?: IntegrationMaxAggregate;
}
