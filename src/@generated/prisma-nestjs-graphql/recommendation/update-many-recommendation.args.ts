import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RecommendationUpdateManyMutationInput } from './recommendation-update-many-mutation.input';
import { Type } from 'class-transformer';
import { RecommendationWhereInput } from './recommendation-where.input';

@ArgsType()
export class UpdateManyRecommendationArgs {

    @Field(() => RecommendationUpdateManyMutationInput, {nullable:false})
    @Type(() => RecommendationUpdateManyMutationInput)
    data!: RecommendationUpdateManyMutationInput;

    @Field(() => RecommendationWhereInput, {nullable:true})
    @Type(() => RecommendationWhereInput)
    where?: RecommendationWhereInput;
}
