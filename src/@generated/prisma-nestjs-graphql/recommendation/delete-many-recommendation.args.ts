import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RecommendationWhereInput } from './recommendation-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyRecommendationArgs {

    @Field(() => RecommendationWhereInput, {nullable:true})
    @Type(() => RecommendationWhereInput)
    where?: RecommendationWhereInput;
}
