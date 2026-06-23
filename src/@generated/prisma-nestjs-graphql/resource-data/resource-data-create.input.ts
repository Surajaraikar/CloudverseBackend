import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { JobInfoCreateNestedOneWithoutResourceDataInput } from '../job-info/job-info-create-nested-one-without-resource-data.input';
import { GraphQLJSON } from 'graphql-type-json';
import { ResourceDataState } from '../prisma/resource-data-state.enum';
import { HideField } from '@nestjs/graphql';
import { RegionMappingCreateNestedOneWithoutResourceDataInput } from '../region-mapping/region-mapping-create-nested-one-without-resource-data.input';
import { Int } from '@nestjs/graphql';
import { TagMappingCreateNestedManyWithoutResourceDataInput } from '../tag-mapping/tag-mapping-create-nested-many-without-resource-data.input';
import { Float } from '@nestjs/graphql';
import { ProductMappingCreateNestedManyWithoutResourceDataInput } from '../product-mapping/product-mapping-create-nested-many-without-resource-data.input';
import { RecommendationCreateNestedManyWithoutResourceDataInput } from '../recommendation/recommendation-create-nested-many-without-resource-data.input';
import { RecommenderInsightCreateNestedManyWithoutResourceDataInput } from '../recommender-insight/recommender-insight-create-nested-many-without-resource-data.input';

@InputType()
export class ResourceDataCreateInput {

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    cloudId!: string;

    @Field(() => String, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsString()
    name?: string;

    @Field(() => JobInfoCreateNestedOneWithoutResourceDataInput, {nullable:false})
    jobInfo!: JobInfoCreateNestedOneWithoutResourceDataInput;

    @Field(() => GraphQLJSON, {nullable:true})
    @Validator.IsOptional()
    variant?: any;

    @Field(() => Boolean, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsBoolean()
    isDeleted?: boolean;

    @Field(() => ResourceDataState, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsEnum(ResourceDataState)
    resourceState?: keyof typeof ResourceDataState;

    @HideField()
    resourceCreatedTime?: Date | string;

    @Field(() => RegionMappingCreateNestedOneWithoutResourceDataInput, {nullable:true})
    region?: RegionMappingCreateNestedOneWithoutResourceDataInput;

    @HideField()
    zoneId?: string;

    @HideField()
    createdBy?: number;

    @HideField()
    updatedBy?: number;

    @HideField()
    createdAt?: Date | string;

    @HideField()
    updatedAt?: Date | string;

    @HideField()
    tagMapping?: TagMappingCreateNestedManyWithoutResourceDataInput;

    @HideField()
    accruedCost?: number;

    @Field(() => ProductMappingCreateNestedManyWithoutResourceDataInput, {nullable:true})
    productMapping?: ProductMappingCreateNestedManyWithoutResourceDataInput;

    @Field(() => RecommendationCreateNestedManyWithoutResourceDataInput, {nullable:true})
    recommendation?: RecommendationCreateNestedManyWithoutResourceDataInput;

    @Field(() => RecommenderInsightCreateNestedManyWithoutResourceDataInput, {nullable:true})
    recommenderInsight?: RecommenderInsightCreateNestedManyWithoutResourceDataInput;
}
