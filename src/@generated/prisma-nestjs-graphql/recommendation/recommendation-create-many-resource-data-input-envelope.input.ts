import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationCreateManyResourceDataInput } from './recommendation-create-many-resource-data.input';
import { Type } from 'class-transformer';

@InputType()
export class RecommendationCreateManyResourceDataInputEnvelope {

    @Field(() => [RecommendationCreateManyResourceDataInput], {nullable:false})
    @Type(() => RecommendationCreateManyResourceDataInput)
    data!: Array<RecommendationCreateManyResourceDataInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
