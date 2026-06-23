import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { ResourceType } from '../resource-type/resource-type.model';
import { Integration } from '../integration/integration.model';
import { JobStatus } from '../prisma/job-status.enum';
import { ResourceData } from '../resource-data/resource-data.model';
import { CostDaily } from '../cost-daily/cost-daily.model';
import { CostDailyByRegion } from '../cost-daily-by-region/cost-daily-by-region.model';
import { CostDailyByZone } from '../cost-daily-by-zone/cost-daily-by-zone.model';
import { CostDailyByDepartment } from '../cost-daily-by-department/cost-daily-by-department.model';
import { CostWeekly } from '../cost-weekly/cost-weekly.model';
import { CostWeeklyByRegion } from '../cost-weekly-by-region/cost-weekly-by-region.model';
import { CostWeeklyByZone } from '../cost-weekly-by-zone/cost-weekly-by-zone.model';
import { CostWeeklyByDepartment } from '../cost-weekly-by-department/cost-weekly-by-department.model';
import { CostMonthly } from '../cost-monthly/cost-monthly.model';
import { CostMonthlyByRegion } from '../cost-monthly-by-region/cost-monthly-by-region.model';
import { CostMonthlyByZone } from '../cost-monthly-by-zone/cost-monthly-by-zone.model';
import { CostMonthlyByDepartment } from '../cost-monthly-by-department/cost-monthly-by-department.model';
import { CostMonthlyByIntegration } from '../cost-monthly-by-integration/cost-monthly-by-integration.model';
import { CostQuarterly } from '../cost-quarterly/cost-quarterly.model';
import { CostMonthlyByResourceType } from '../cost-monthly-by-resource-type/cost-monthly-by-resource-type.model';
import { CostWeeklyByResourceType } from '../cost-weekly-by-resource-type/cost-weekly-by-resource-type.model';
import { CostDailyByResourceType } from '../cost-daily-by-resource-type/cost-daily-by-resource-type.model';
import { Recommendation } from '../recommendation/recommendation.model';
import { RecommenderInsight } from '../recommender-insight/recommender-insight.model';
import { ResourceMetrics5m } from '../resource-metrics-5-m/resource-metrics-5-m.model';
import { ResourceMetricsDaily } from '../resource-metrics-daily/resource-metrics-daily.model';
import { ResourceMetricsHourly } from '../resource-metrics-hourly/resource-metrics-hourly.model';
import { ResourceMetricsWeekly } from '../resource-metrics-weekly/resource-metrics-weekly.model';
import { ResourceMetricsMonthly } from '../resource-metrics-monthly/resource-metrics-monthly.model';
import { JobInfoCount } from './job-info-count.output';

@ObjectType()
export class JobInfo {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:true})
    name!: string | null;

    @Field(() => Int, {nullable:false})
    resourceTypeId!: number;

    @Field(() => ResourceType, {nullable:false})
    resourceType?: ResourceType;

    @Field(() => Int, {nullable:false})
    integrationId!: number;

    @Field(() => Integration, {nullable:false})
    integration?: Integration;

    @Field(() => JobStatus, {nullable:false,defaultValue:'UNFINISHED'})
    status!: keyof typeof JobStatus;

    @Field(() => Boolean, {nullable:false,defaultValue:false})
    isDeleted!: boolean;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => [ResourceData], {nullable:true})
    resourceData?: Array<ResourceData>;

    @Field(() => [CostDaily], {nullable:true})
    costDaily?: Array<CostDaily>;

    @Field(() => [CostDailyByRegion], {nullable:true})
    costDailyByRegion?: Array<CostDailyByRegion>;

    @Field(() => [CostDailyByZone], {nullable:true})
    costDailyByZone?: Array<CostDailyByZone>;

    @Field(() => [CostDailyByDepartment], {nullable:true})
    costDailyByDepartment?: Array<CostDailyByDepartment>;

    @Field(() => [CostWeekly], {nullable:true})
    costWeekly?: Array<CostWeekly>;

    @Field(() => [CostWeeklyByRegion], {nullable:true})
    costWeeklyByRegion?: Array<CostWeeklyByRegion>;

    @Field(() => [CostWeeklyByZone], {nullable:true})
    costWeeklyByZone?: Array<CostWeeklyByZone>;

    @Field(() => [CostWeeklyByDepartment], {nullable:true})
    costWeeklyByDepartment?: Array<CostWeeklyByDepartment>;

    @Field(() => [CostMonthly], {nullable:true})
    costMonthly?: Array<CostMonthly>;

    @Field(() => [CostMonthlyByRegion], {nullable:true})
    costMonthlyByRegion?: Array<CostMonthlyByRegion>;

    @Field(() => [CostMonthlyByZone], {nullable:true})
    costMonthlyByZone?: Array<CostMonthlyByZone>;

    @Field(() => [CostMonthlyByDepartment], {nullable:true})
    costMonthlyByDepartment?: Array<CostMonthlyByDepartment>;

    @Field(() => [CostMonthlyByIntegration], {nullable:true})
    costMonthlyByIntegration?: Array<CostMonthlyByIntegration>;

    @Field(() => [CostQuarterly], {nullable:true})
    costQuarterly?: Array<CostQuarterly>;

    @Field(() => [CostMonthlyByResourceType], {nullable:true})
    CostMonthlyByResourceType?: Array<CostMonthlyByResourceType>;

    @Field(() => [CostWeeklyByResourceType], {nullable:true})
    CostWeeklyByResourceType?: Array<CostWeeklyByResourceType>;

    @Field(() => [CostDailyByResourceType], {nullable:true})
    CostDailyByResourceType?: Array<CostDailyByResourceType>;

    @Field(() => [Recommendation], {nullable:true})
    recommendation?: Array<Recommendation>;

    @Field(() => [RecommenderInsight], {nullable:true})
    recommenderInsight?: Array<RecommenderInsight>;

    @Field(() => [ResourceMetrics5m], {nullable:true})
    resourceMetrics5m?: Array<ResourceMetrics5m>;

    @Field(() => [ResourceMetricsDaily], {nullable:true})
    ResourceMetricsDaily?: Array<ResourceMetricsDaily>;

    @Field(() => [ResourceMetricsHourly], {nullable:true})
    resourceMetricsHourly?: Array<ResourceMetricsHourly>;

    @Field(() => [ResourceMetricsWeekly], {nullable:true})
    resourceMetricsWeekly?: Array<ResourceMetricsWeekly>;

    @Field(() => [ResourceMetricsMonthly], {nullable:true})
    resourceMetricsMonthly?: Array<ResourceMetricsMonthly>;

    @Field(() => JobInfoCount, {nullable:false})
    _count?: JobInfoCount;
}
