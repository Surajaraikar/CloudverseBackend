import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationCreateWithoutJobInfoInput } from './recommendation-create-without-job-info.input';
import { Type } from 'class-transformer';
import { RecommendationCreateOrConnectWithoutJobInfoInput } from './recommendation-create-or-connect-without-job-info.input';
import { RecommendationUpsertWithWhereUniqueWithoutJobInfoInput } from './recommendation-upsert-with-where-unique-without-job-info.input';
import { RecommendationCreateManyJobInfoInputEnvelope } from './recommendation-create-many-job-info-input-envelope.input';
import { RecommendationWhereUniqueInput } from './recommendation-where-unique.input';
import { RecommendationUpdateWithWhereUniqueWithoutJobInfoInput } from './recommendation-update-with-where-unique-without-job-info.input';
import { RecommendationUpdateManyWithWhereWithoutJobInfoInput } from './recommendation-update-many-with-where-without-job-info.input';
import { RecommendationScalarWhereInput } from './recommendation-scalar-where.input';

@InputType()
export class RecommendationUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [RecommendationCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => RecommendationCreateWithoutJobInfoInput)
    create?: Array<RecommendationCreateWithoutJobInfoInput>;

    @Field(() => [RecommendationCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => RecommendationCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<RecommendationCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [RecommendationUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => RecommendationUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<RecommendationUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => RecommendationCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => RecommendationCreateManyJobInfoInputEnvelope)
    createMany?: RecommendationCreateManyJobInfoInputEnvelope;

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

    @Field(() => [RecommendationUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => RecommendationUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<RecommendationUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [RecommendationUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => RecommendationUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<RecommendationUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [RecommendationScalarWhereInput], {nullable:true})
    @Type(() => RecommendationScalarWhereInput)
    deleteMany?: Array<RecommendationScalarWhereInput>;
}
