import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommenderInsightCreateManyJobInfoInput } from './recommender-insight-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class RecommenderInsightCreateManyJobInfoInputEnvelope {

    @Field(() => [RecommenderInsightCreateManyJobInfoInput], {nullable:false})
    @Type(() => RecommenderInsightCreateManyJobInfoInput)
    data!: Array<RecommenderInsightCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
