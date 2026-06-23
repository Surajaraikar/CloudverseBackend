import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationCreateWithoutResourceDataInput } from './recommendation-create-without-resource-data.input';
import { Type } from 'class-transformer';
import { RecommendationCreateOrConnectWithoutResourceDataInput } from './recommendation-create-or-connect-without-resource-data.input';
import { RecommendationUpsertWithWhereUniqueWithoutResourceDataInput } from './recommendation-upsert-with-where-unique-without-resource-data.input';
import { RecommendationCreateManyResourceDataInputEnvelope } from './recommendation-create-many-resource-data-input-envelope.input';
import { RecommendationWhereUniqueInput } from './recommendation-where-unique.input';
import { RecommendationUpdateWithWhereUniqueWithoutResourceDataInput } from './recommendation-update-with-where-unique-without-resource-data.input';
import { RecommendationUpdateManyWithWhereWithoutResourceDataInput } from './recommendation-update-many-with-where-without-resource-data.input';
import { RecommendationScalarWhereInput } from './recommendation-scalar-where.input';

@InputType()
export class RecommendationUncheckedUpdateManyWithoutResourceDataNestedInput {

    @Field(() => [RecommendationCreateWithoutResourceDataInput], {nullable:true})
    @Type(() => RecommendationCreateWithoutResourceDataInput)
    create?: Array<RecommendationCreateWithoutResourceDataInput>;

    @Field(() => [RecommendationCreateOrConnectWithoutResourceDataInput], {nullable:true})
    @Type(() => RecommendationCreateOrConnectWithoutResourceDataInput)
    connectOrCreate?: Array<RecommendationCreateOrConnectWithoutResourceDataInput>;

    @Field(() => [RecommendationUpsertWithWhereUniqueWithoutResourceDataInput], {nullable:true})
    @Type(() => RecommendationUpsertWithWhereUniqueWithoutResourceDataInput)
    upsert?: Array<RecommendationUpsertWithWhereUniqueWithoutResourceDataInput>;

    @Field(() => RecommendationCreateManyResourceDataInputEnvelope, {nullable:true})
    @Type(() => RecommendationCreateManyResourceDataInputEnvelope)
    createMany?: RecommendationCreateManyResourceDataInputEnvelope;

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

    @Field(() => [RecommendationUpdateWithWhereUniqueWithoutResourceDataInput], {nullable:true})
    @Type(() => RecommendationUpdateWithWhereUniqueWithoutResourceDataInput)
    update?: Array<RecommendationUpdateWithWhereUniqueWithoutResourceDataInput>;

    @Field(() => [RecommendationUpdateManyWithWhereWithoutResourceDataInput], {nullable:true})
    @Type(() => RecommendationUpdateManyWithWhereWithoutResourceDataInput)
    updateMany?: Array<RecommendationUpdateManyWithWhereWithoutResourceDataInput>;

    @Field(() => [RecommendationScalarWhereInput], {nullable:true})
    @Type(() => RecommendationScalarWhereInput)
    deleteMany?: Array<RecommendationScalarWhereInput>;
}
