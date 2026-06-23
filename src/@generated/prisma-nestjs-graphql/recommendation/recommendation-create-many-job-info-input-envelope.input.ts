import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationCreateManyJobInfoInput } from './recommendation-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class RecommendationCreateManyJobInfoInputEnvelope {

    @Field(() => [RecommendationCreateManyJobInfoInput], {nullable:false})
    @Type(() => RecommendationCreateManyJobInfoInput)
    data!: Array<RecommendationCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
