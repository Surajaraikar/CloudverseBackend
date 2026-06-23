import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { GraphQLJSON } from 'graphql-type-json';
import { ResourceDataState } from '../prisma/resource-data-state.enum';
import { TagMappingUncheckedCreateNestedManyWithoutResourceDataInput } from '../tag-mapping/tag-mapping-unchecked-create-nested-many-without-resource-data.input';
import { Float } from '@nestjs/graphql';
import { ProductMappingUncheckedCreateNestedManyWithoutResourceDataInput } from '../product-mapping/product-mapping-unchecked-create-nested-many-without-resource-data.input';
import { RecommendationUncheckedCreateNestedManyWithoutResourceDataInput } from '../recommendation/recommendation-unchecked-create-nested-many-without-resource-data.input';
import { RecommenderInsightUncheckedCreateNestedManyWithoutResourceDataInput } from '../recommender-insight/recommender-insight-unchecked-create-nested-many-without-resource-data.input';

@InputType()
export class ResourceDataUncheckedCreateInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    cloudId!: string;

    @Field(() => String, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsString()
    name?: string;

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;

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

    @Field(() => Date, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsDate()
    resourceCreatedTime?: Date | string;

    @Field(() => String, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsString()
    regionId?: string;

    @Field(() => String, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsString()
    zoneId?: string;

    @Field(() => Int, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsNumber()
    createdBy?: number;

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

    @Field(() => TagMappingUncheckedCreateNestedManyWithoutResourceDataInput, {nullable:true})
    tagMapping?: TagMappingUncheckedCreateNestedManyWithoutResourceDataInput;

    @Field(() => Float, {nullable:true})
    accruedCost?: number;

    @Field(() => ProductMappingUncheckedCreateNestedManyWithoutResourceDataInput, {nullable:true})
    productMapping?: ProductMappingUncheckedCreateNestedManyWithoutResourceDataInput;

    @Field(() => RecommendationUncheckedCreateNestedManyWithoutResourceDataInput, {nullable:true})
    recommendation?: RecommendationUncheckedCreateNestedManyWithoutResourceDataInput;

    @Field(() => RecommenderInsightUncheckedCreateNestedManyWithoutResourceDataInput, {nullable:true})
    recommenderInsight?: RecommenderInsightUncheckedCreateNestedManyWithoutResourceDataInput;
}
