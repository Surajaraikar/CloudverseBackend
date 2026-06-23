import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RecommenderInsightCreateManyInput } from './recommender-insight-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyRecommenderInsightArgs {

    @Field(() => [RecommenderInsightCreateManyInput], {nullable:false})
    @Type(() => RecommenderInsightCreateManyInput)
    data!: Array<RecommenderInsightCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
