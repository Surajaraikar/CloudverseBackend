import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommenderInsightCreateWithoutResourceDataInput } from './recommender-insight-create-without-resource-data.input';
import { Type } from 'class-transformer';
import { RecommenderInsightCreateOrConnectWithoutResourceDataInput } from './recommender-insight-create-or-connect-without-resource-data.input';
import { RecommenderInsightUpsertWithWhereUniqueWithoutResourceDataInput } from './recommender-insight-upsert-with-where-unique-without-resource-data.input';
import { RecommenderInsightCreateManyResourceDataInputEnvelope } from './recommender-insight-create-many-resource-data-input-envelope.input';
import { RecommenderInsightWhereUniqueInput } from './recommender-insight-where-unique.input';
import { RecommenderInsightUpdateWithWhereUniqueWithoutResourceDataInput } from './recommender-insight-update-with-where-unique-without-resource-data.input';
import { RecommenderInsightUpdateManyWithWhereWithoutResourceDataInput } from './recommender-insight-update-many-with-where-without-resource-data.input';
import { RecommenderInsightScalarWhereInput } from './recommender-insight-scalar-where.input';

@InputType()
export class RecommenderInsightUncheckedUpdateManyWithoutResourceDataNestedInput {

    @Field(() => [RecommenderInsightCreateWithoutResourceDataInput], {nullable:true})
    @Type(() => RecommenderInsightCreateWithoutResourceDataInput)
    create?: Array<RecommenderInsightCreateWithoutResourceDataInput>;

    @Field(() => [RecommenderInsightCreateOrConnectWithoutResourceDataInput], {nullable:true})
    @Type(() => RecommenderInsightCreateOrConnectWithoutResourceDataInput)
    connectOrCreate?: Array<RecommenderInsightCreateOrConnectWithoutResourceDataInput>;

    @Field(() => [RecommenderInsightUpsertWithWhereUniqueWithoutResourceDataInput], {nullable:true})
    @Type(() => RecommenderInsightUpsertWithWhereUniqueWithoutResourceDataInput)
    upsert?: Array<RecommenderInsightUpsertWithWhereUniqueWithoutResourceDataInput>;

    @Field(() => RecommenderInsightCreateManyResourceDataInputEnvelope, {nullable:true})
    @Type(() => RecommenderInsightCreateManyResourceDataInputEnvelope)
    createMany?: RecommenderInsightCreateManyResourceDataInputEnvelope;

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

    @Field(() => [RecommenderInsightUpdateWithWhereUniqueWithoutResourceDataInput], {nullable:true})
    @Type(() => RecommenderInsightUpdateWithWhereUniqueWithoutResourceDataInput)
    update?: Array<RecommenderInsightUpdateWithWhereUniqueWithoutResourceDataInput>;

    @Field(() => [RecommenderInsightUpdateManyWithWhereWithoutResourceDataInput], {nullable:true})
    @Type(() => RecommenderInsightUpdateManyWithWhereWithoutResourceDataInput)
    updateMany?: Array<RecommenderInsightUpdateManyWithWhereWithoutResourceDataInput>;

    @Field(() => [RecommenderInsightScalarWhereInput], {nullable:true})
    @Type(() => RecommenderInsightScalarWhereInput)
    deleteMany?: Array<RecommenderInsightScalarWhereInput>;
}
