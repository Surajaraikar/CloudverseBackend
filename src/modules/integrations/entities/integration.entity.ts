import { ObjectType } from '@nestjs/graphql'
import { Integration as IntegrationModel } from '../../../@generated/prisma-nestjs-graphql/integration/integration.model'

@ObjectType()
export class Integration extends IntegrationModel {}
