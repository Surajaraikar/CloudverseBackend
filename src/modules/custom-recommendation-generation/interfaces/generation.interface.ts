import { RecommendationUncheckedCreateInput } from '@generated/prisma-nestjs-graphql/recommendation/recommendation-unchecked-create.input'
import { ResourceData } from '@prisma/client'

export interface GenerationInterface {
  validateBasedRule(resourceData: ResourceData): Promise<boolean>
  generateMany(
    orgId: number,
    jobId: number,
    resourceData: ResourceData[],
  ): Promise<void>
  generate(
    orgId: number,
    jobId: number,
    resourceData: ResourceData,
  ): Promise<RecommendationUncheckedCreateInput | undefined>
}
