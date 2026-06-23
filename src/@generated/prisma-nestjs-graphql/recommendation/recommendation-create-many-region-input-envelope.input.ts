import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationCreateManyRegionInput } from './recommendation-create-many-region.input';
import { Type } from 'class-transformer';

@InputType()
export class RecommendationCreateManyRegionInputEnvelope {

    @Field(() => [RecommendationCreateManyRegionInput], {nullable:false})
    @Type(() => RecommendationCreateManyRegionInput)
    data!: Array<RecommendationCreateManyRegionInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
