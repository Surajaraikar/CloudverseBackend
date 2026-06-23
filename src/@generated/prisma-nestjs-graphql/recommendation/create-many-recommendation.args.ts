import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RecommendationCreateManyInput } from './recommendation-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyRecommendationArgs {

    @Field(() => [RecommendationCreateManyInput], {nullable:false})
    @Type(() => RecommendationCreateManyInput)
    data!: Array<RecommendationCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
