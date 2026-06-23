import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommenderInsightCreateManyResourceDataInput } from './recommender-insight-create-many-resource-data.input';
import { Type } from 'class-transformer';

@InputType()
export class RecommenderInsightCreateManyResourceDataInputEnvelope {

    @Field(() => [RecommenderInsightCreateManyResourceDataInput], {nullable:false})
    @Type(() => RecommenderInsightCreateManyResourceDataInput)
    data!: Array<RecommenderInsightCreateManyResourceDataInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
