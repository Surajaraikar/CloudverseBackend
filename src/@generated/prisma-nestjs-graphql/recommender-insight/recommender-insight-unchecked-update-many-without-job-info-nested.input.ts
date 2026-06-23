import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommenderInsightCreateWithoutJobInfoInput } from './recommender-insight-create-without-job-info.input';
import { Type } from 'class-transformer';
import { RecommenderInsightCreateOrConnectWithoutJobInfoInput } from './recommender-insight-create-or-connect-without-job-info.input';
import { RecommenderInsightUpsertWithWhereUniqueWithoutJobInfoInput } from './recommender-insight-upsert-with-where-unique-without-job-info.input';
import { RecommenderInsightCreateManyJobInfoInputEnvelope } from './recommender-insight-create-many-job-info-input-envelope.input';
import { RecommenderInsightWhereUniqueInput } from './recommender-insight-where-unique.input';
import { RecommenderInsightUpdateWithWhereUniqueWithoutJobInfoInput } from './recommender-insight-update-with-where-unique-without-job-info.input';
import { RecommenderInsightUpdateManyWithWhereWithoutJobInfoInput } from './recommender-insight-update-many-with-where-without-job-info.input';
import { RecommenderInsightScalarWhereInput } from './recommender-insight-scalar-where.input';

@InputType()
export class RecommenderInsightUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [RecommenderInsightCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => RecommenderInsightCreateWithoutJobInfoInput)
    create?: Array<RecommenderInsightCreateWithoutJobInfoInput>;

    @Field(() => [RecommenderInsightCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => RecommenderInsightCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<RecommenderInsightCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [RecommenderInsightUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => RecommenderInsightUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<RecommenderInsightUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => RecommenderInsightCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => RecommenderInsightCreateManyJobInfoInputEnvelope)
    createMany?: RecommenderInsightCreateManyJobInfoInputEnvelope;

    @Field(() => [RecommenderInsightWhereUniqueInput], {nullable:true})
    @Type(() => RecommenderInsightWhereUniqueInput)
    set?: Array<RecommenderInsightWhereUniqueInput>;

    @Field(() => [RecommenderInsightWhereUniqueInput], {nullable:true})
    @Type(() => RecommenderInsightWhereUniqueInput)
    disconnect?: Array<RecommenderInsightWhereUniqueInput>;

    @Field(() => [RecommenderInsightWhereUniqueInput], {nullable:true})
    @Type(() => RecommenderInsightWhereUniqueInput)
    delete?: Array<RecommenderInsightWhereUniqueInput>;

    @Field(() => [RecommenderInsightWhereUniqueInput], {nullable:true})
    @Type(() => RecommenderInsightWhereUniqueInput)
    connect?: Array<RecommenderInsightWhereUniqueInput>;

    @Field(() => [RecommenderInsightUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => RecommenderInsightUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<RecommenderInsightUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [RecommenderInsightUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => RecommenderInsightUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<RecommenderInsightUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [RecommenderInsightScalarWhereInput], {nullable:true})
    @Type(() => RecommenderInsightScalarWhereInput)
    deleteMany?: Array<RecommenderInsightScalarWhereInput>;
}
