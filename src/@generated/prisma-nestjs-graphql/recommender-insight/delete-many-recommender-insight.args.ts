import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RecommenderInsightWhereInput } from './recommender-insight-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyRecommenderInsightArgs {

    @Field(() => RecommenderInsightWhereInput, {nullable:true})
    @Type(() => RecommenderInsightWhereInput)
    where?: RecommenderInsightWhereInput;
}
