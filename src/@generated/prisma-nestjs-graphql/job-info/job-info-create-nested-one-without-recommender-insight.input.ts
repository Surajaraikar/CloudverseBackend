import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutRecommenderInsightInput } from './job-info-create-without-recommender-insight.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutRecommenderInsightInput } from './job-info-create-or-connect-without-recommender-insight.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutRecommenderInsightInput {

    @Field(() => JobInfoCreateWithoutRecommenderInsightInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutRecommenderInsightInput)
    create?: JobInfoCreateWithoutRecommenderInsightInput;

    @Field(() => JobInfoCreateOrConnectWithoutRecommenderInsightInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutRecommenderInsightInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutRecommenderInsightInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
