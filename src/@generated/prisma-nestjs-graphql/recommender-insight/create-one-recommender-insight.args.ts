import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RecommenderInsightCreateInput } from './recommender-insight-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneRecommenderInsightArgs {

    @Field(() => RecommenderInsightCreateInput, {nullable:false})
    @Type(() => RecommenderInsightCreateInput)
    @ValidateNested()
    data!: RecommenderInsightCreateInput;
}
