import { CreateIntegrationInput } from './create-integration.input'
import { InputType, PartialType } from '@nestjs/graphql'

@InputType()
export class UpdateIntegrationDto extends PartialType(CreateIntegrationInput) {}
