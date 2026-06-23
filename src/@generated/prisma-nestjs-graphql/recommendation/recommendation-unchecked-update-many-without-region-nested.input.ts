import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationCreateWithoutRegionInput } from './recommendation-create-without-region.input';
import { Type } from 'class-transformer';
import { RecommendationCreateOrConnectWithoutRegionInput } from './recommendation-create-or-connect-without-region.input';
import { RecommendationUpsertWithWhereUniqueWithoutRegionInput } from './recommendation-upsert-with-where-unique-without-region.input';
import { RecommendationCreateManyRegionInputEnvelope } from './recommendation-create-many-region-input-envelope.input';
import { RecommendationWhereUniqueInput } from './recommendation-where-unique.input';
import { RecommendationUpdateWithWhereUniqueWithoutRegionInput } from './recommendation-update-with-where-unique-without-region.input';
import { RecommendationUpdateManyWithWhereWithoutRegionInput } from './recommendation-update-many-with-where-without-region.input';
import { RecommendationScalarWhereInput } from './recommendation-scalar-where.input';

@InputType()
export class RecommendationUncheckedUpdateManyWithoutRegionNestedInput {

    @Field(() => [RecommendationCreateWithoutRegionInput], {nullable:true})
    @Type(() => RecommendationCreateWithoutRegionInput)
    create?: Array<RecommendationCreateWithoutRegionInput>;

    @Field(() => [RecommendationCreateOrConnectWithoutRegionInput], {nullable:true})
    @Type(() => RecommendationCreateOrConnectWithoutRegionInput)
    connectOrCreate?: Array<RecommendationCreateOrConnectWithoutRegionInput>;

    @Field(() => [RecommendationUpsertWithWhereUniqueWithoutRegionInput], {nullable:true})
    @Type(() => RecommendationUpsertWithWhereUniqueWithoutRegionInput)
    upsert?: Array<RecommendationUpsertWithWhereUniqueWithoutRegionInput>;

    @Field(() => RecommendationCreateManyRegionInputEnvelope, {nullable:true})
    @Type(() => RecommendationCreateManyRegionInputEnvelope)
    createMany?: RecommendationCreateManyRegionInputEnvelope;

    @Field(() => [RecommendationWhereUniqueInput], {nullable:true})
    @Type(() => RecommendationWhereUniqueInput)
    set?: Array<RecommendationWhereUniqueInput>;

    @Field(() => [RecommendationWhereUniqueInput], {nullable:true})
    @Type(() => RecommendationWhereUniqueInput)
    disconnect?: Array<RecommendationWhereUniqueInput>;

    @Field(() => [RecommendationWhereUniqueInput], {nullable:true})
    @Type(() => RecommendationWhereUniqueInput)
    delete?: Array<RecommendationWhereUniqueInput>;

    @Field(() => [RecommendationWhereUniqueInput], {nullable:true})
    @Type(() => RecommendationWhereUniqueInput)
    connect?: Array<RecommendationWhereUniqueInput>;

    @Field(() => [RecommendationUpdateWithWhereUniqueWithoutRegionInput], {nullable:true})
    @Type(() => RecommendationUpdateWithWhereUniqueWithoutRegionInput)
    update?: Array<RecommendationUpdateWithWhereUniqueWithoutRegionInput>;

    @Field(() => [RecommendationUpdateManyWithWhereWithoutRegionInput], {nullable:true})
    @Type(() => RecommendationUpdateManyWithWhereWithoutRegionInput)
    updateMany?: Array<RecommendationUpdateManyWithWhereWithoutRegionInput>;

    @Field(() => [RecommendationScalarWhereInput], {nullable:true})
    @Type(() => RecommendationScalarWhereInput)
    deleteMany?: Array<RecommendationScalarWhereInput>;
}
