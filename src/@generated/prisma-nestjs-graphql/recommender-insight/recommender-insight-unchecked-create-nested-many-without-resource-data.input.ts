import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommenderInsightCreateWithoutResourceDataInput } from './recommender-insight-create-without-resource-data.input';
import { Type } from 'class-transformer';
import { RecommenderInsightCreateOrConnectWithoutResourceDataInput } from './recommender-insight-create-or-connect-without-resource-data.input';
import { RecommenderInsightCreateManyResourceDataInputEnvelope } from './recommender-insight-create-many-resource-data-input-envelope.input';
import { RecommenderInsightWhereUniqueInput } from './recommender-insight-where-unique.input';

@InputType()
export class RecommenderInsightUncheckedCreateNestedManyWithoutResourceDataInput {

    @Field(() => [RecommenderInsightCreateWithoutResourceDataInput], {nullable:true})
    @Type(() => RecommenderInsightCreateWithoutResourceDataInput)
    create?: Array<RecommenderInsightCreateWithoutResourceDataInput>;

    @Field(() => [RecommenderInsightCreateOrConnectWithoutResourceDataInput], {nullable:true})
    @Type(() => RecommenderInsightCreateOrConnectWithoutResourceDataInput)
    connectOrCreate?: Array<RecommenderInsightCreateOrConnectWithoutResourceDataInput>;

    @Field(() => RecommenderInsightCreateManyResourceDataInputEnvelope, {nullable:true})
    @Type(() => RecommenderInsightCreateManyResourceDataInputEnvelope)
    createMany?: RecommenderInsightCreateManyResourceDataInputEnvelope;

    @Field(() => [RecommenderInsightWhereUniqueInput], {nullable:true})
    @Type(() => RecommenderInsightWhereUniqueInput)
    connect?: Array<RecommenderInsightWhereUniqueInput>;
}
