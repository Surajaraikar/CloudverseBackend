import { Schema$GoogleCloudRecommenderV1Insight } from '../../interfaces/gcp/googleapis/recommendations.interface'
import { RecommenderInsightCreateInterface } from '../../interfaces/recommender-insight.interface'

async function RecommenderInsightTransform(
  prisma,
  jobInfoId: number,
  rawInsights: Array<Schema$GoogleCloudRecommenderV1Insight>,
  orgId: number,
): Promise<Array<RecommenderInsightCreateInterface>> {
  try {
    const result = []
    for (const item of rawInsights) {
      const zone = item.name.split('/')[3]
      let recommendationConnections = []
      if (item.associatedRecommendations?.length > 0) {
        const recommendations = await prisma.recommendation.findMany({
          where: {
            jobInfo: {
              integration: {
                orgId,
                jobInfo: {
                  some: {
                    id: jobInfoId,
                  },
                },
              },
            },
            recommendationCloudId: {
              in: item.associatedRecommendations?.map((r) => {
                const listElements = r?.recommendation?.split('/')
                return listElements[listElements.length - 1]
              }),
            },
            isDeleted: false,
          },
        })
        recommendationConnections = recommendations.map((r) => {
          return {
            id: r.id,
          }
        })
      }
      const listElements = item.targetResources[0].split('/')
      const resourceData = await prisma.resourceData.findFirst({
        where: {
          jobInfo: {
            integration: {
              jobInfo: {
                some: { id: jobInfoId },
              },
            },
          },
          name: listElements[listElements.length - 1],
          isDeleted: false,
        },
      })
      const nameSplits = item.name.split('/')
      const recommenderInsightCreate: RecommenderInsightCreateInterface = {
        category: item.category,
        description: item.description,
        insightSubtype: item.insightSubtype,
        jobInfoId: jobInfoId,
        location: zone,
        name: item.name,
        recommendation:
          recommendationConnections.length > 0
            ? { connect: recommendationConnections }
            : undefined,
        recommenderInsightCloudId: nameSplits[nameSplits.length - 1],
        resourceDataId: resourceData?.id,
        state: item.stateInfo.state,
        variant: item,
      }
      result.push(recommenderInsightCreate)
    }
    console.log(`🔑 Transformed insights found: ${result.length}`)
    return result
  } catch (e) {
    console.log(e)
  }
}

export { RecommenderInsightTransform }
