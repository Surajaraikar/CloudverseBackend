import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RecommenderInsightUpdateManyMutationInput } from './recommender-insight-update-many-mutation.input';
import { Type } from 'class-transformer';
import { RecommenderInsightWhereInput } from './recommender-insight-where.input';

@ArgsType()
export class UpdateManyRecommenderInsightArgs {

    @Field(() => RecommenderInsightUpdateManyMutationInput, {nullable:false})
    @Type(() => RecommenderInsightUpdateManyMutationInput)
    data!: RecommenderInsightUpdateManyMutationInput;

    @Field(() => RecommenderInsightWhereInput, {nullable:true})
    @Type(() => RecommenderInsightWhereInput)
    where?: RecommenderInsightWhereInput;
}
