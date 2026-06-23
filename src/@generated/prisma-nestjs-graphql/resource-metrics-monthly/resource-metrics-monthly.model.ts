import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { PerformanceMetricsTypeEnum } from '../prisma/performance-metrics-type.enum';
import { Float } from '@nestjs/graphql';
import { RegionMapping } from '../region-mapping/region-mapping.model';
import { JobInfo } from '../job-info/job-info.model';

@ObjectType()
export class ResourceMetricsMonthly {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:true})
    label!: string | null;

    @Field(() => PerformanceMetricsTypeEnum, {nullable:false})
    type!: keyof typeof PerformanceMetricsTypeEnum;

    @Field(() => String, {nullable:false})
    cloudId!: string;

    /**
     * @Validator
     */
    @Field(() => Date, {nullable:false,description:'@Validator'})
    datetime!: Date;

    @Field(() => Float, {nullable:true})
    avgValue!: number | null;

    @Field(() => Float, {nullable:true})
    minValue!: number | null;

    @Field(() => Float, {nullable:true})
    maxValue!: number | null;

    @Field(() => Float, {nullable:true})
    totalValue!: number | null;

    @Field(() => String, {nullable:false})
    unit!: string;

    @Field(() => Boolean, {nullable:false,defaultValue:false})
    isDeleted!: boolean;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => String, {nullable:true})
    regionId!: string | null;

    @Field(() => RegionMapping, {nullable:true})
    region?: RegionMapping | null;

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;

    @Field(() => JobInfo, {nullable:false})
    jobInfo?: JobInfo;
}
