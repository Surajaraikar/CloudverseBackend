import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationCreateWithoutJobInfoInput } from './recommendation-create-without-job-info.input';
import { Type } from 'class-transformer';
import { RecommendationCreateOrConnectWithoutJobInfoInput } from './recommendation-create-or-connect-without-job-info.input';
import { RecommendationCreateManyJobInfoInputEnvelope } from './recommendation-create-many-job-info-input-envelope.input';
import { RecommendationWhereUniqueInput } from './recommendation-where-unique.input';

@InputType()
export class RecommendationUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [RecommendationCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => RecommendationCreateWithoutJobInfoInput)
    create?: Array<RecommendationCreateWithoutJobInfoInput>;

    @Field(() => [RecommendationCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => RecommendationCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<RecommendationCreateOrConnectWithoutJobInfoInput>;

    @Field(() => RecommendationCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => RecommendationCreateManyJobInfoInputEnvelope)
    createMany?: RecommendationCreateManyJobInfoInputEnvelope;

    @Field(() => [RecommendationWhereUniqueInput], {nullable:true})
    @Type(() => RecommendationWhereUniqueInput)
    connect?: Array<RecommendationWhereUniqueInput>;
}
