import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ProductMappingCreateManyResourceDataInput } from './product-mapping-create-many-resource-data.input';
import { Type } from 'class-transformer';

@InputType()
export class ProductMappingCreateManyResourceDataInputEnvelope {

    @Field(() => [ProductMappingCreateManyResourceDataInput], {nullable:false})
    @Type(() => ProductMappingCreateManyResourceDataInput)
    data!: Array<ProductMappingCreateManyResourceDataInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
