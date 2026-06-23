import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationCreateWithoutRegionInput } from './recommendation-create-without-region.input';
import { Type } from 'class-transformer';
import { RecommendationCreateOrConnectWithoutRegionInput } from './recommendation-create-or-connect-without-region.input';
import { RecommendationCreateManyRegionInputEnvelope } from './recommendation-create-many-region-input-envelope.input';
import { RecommendationWhereUniqueInput } from './recommendation-where-unique.input';

@InputType()
export class RecommendationUncheckedCreateNestedManyWithoutRegionInput {

    @Field(() => [RecommendationCreateWithoutRegionInput], {nullable:true})
    @Type(() => RecommendationCreateWithoutRegionInput)
    create?: Array<RecommendationCreateWithoutRegionInput>;

    @Field(() => [RecommendationCreateOrConnectWithoutRegionInput], {nullable:true})
    @Type(() => RecommendationCreateOrConnectWithoutRegionInput)
    connectOrCreate?: Array<RecommendationCreateOrConnectWithoutRegionInput>;

    @Field(() => RecommendationCreateManyRegionInputEnvelope, {nullable:true})
    @Type(() => RecommendationCreateManyRegionInputEnvelope)
    createMany?: RecommendationCreateManyRegionInputEnvelope;

    @Field(() => [RecommendationWhereUniqueInput], {nullable:true})
    @Type(() => RecommendationWhereUniqueInput)
    connect?: Array<RecommendationWhereUniqueInput>;
}
