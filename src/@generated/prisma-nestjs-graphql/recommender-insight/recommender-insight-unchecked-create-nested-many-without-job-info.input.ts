import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommenderInsightCreateWithoutJobInfoInput } from './recommender-insight-create-without-job-info.input';
import { Type } from 'class-transformer';
import { RecommenderInsightCreateOrConnectWithoutJobInfoInput } from './recommender-insight-create-or-connect-without-job-info.input';
import { RecommenderInsightCreateManyJobInfoInputEnvelope } from './recommender-insight-create-many-job-info-input-envelope.input';
import { RecommenderInsightWhereUniqueInput } from './recommender-insight-where-unique.input';

@InputType()
export class RecommenderInsightUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [RecommenderInsightCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => RecommenderInsightCreateWithoutJobInfoInput)
    create?: Array<RecommenderInsightCreateWithoutJobInfoInput>;

    @Field(() => [RecommenderInsightCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => RecommenderInsightCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<RecommenderInsightCreateOrConnectWithoutJobInfoInput>;

    @Field(() => RecommenderInsightCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => RecommenderInsightCreateManyJobInfoInputEnvelope)
    createMany?: RecommenderInsightCreateManyJobInfoInputEnvelope;

    @Field(() => [RecommenderInsightWhereUniqueInput], {nullable:true})
    @Type(() => RecommenderInsightWhereUniqueInput)
    connect?: Array<RecommenderInsightWhereUniqueInput>;
}
