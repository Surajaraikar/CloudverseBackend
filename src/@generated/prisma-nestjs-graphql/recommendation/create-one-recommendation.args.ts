import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RecommendationCreateInput } from './recommendation-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneRecommendationArgs {

    @Field(() => RecommendationCreateInput, {nullable:false})
    @Type(() => RecommendationCreateInput)
    @ValidateNested()
    data!: RecommendationCreateInput;
}
