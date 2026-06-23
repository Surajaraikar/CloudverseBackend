import { v1 as containerV1 } from '@google-cloud/container'
import { Integration } from '@prisma/client'
import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'

export const RESOURCE_LABEL_RANGE_ID = 'cloudverse_range_id'
export const RESOURCE_LABEL_POST_ID = 'cloudverse_post_id'

@Injectable()
export class GcpK8sClusterService implements CloudApiMethodsInterface<any> {
  protected logger = new Logger(this.constructor.name)

  async fetchAll(integration: Integration): Promise<any[]> {
    try {
      const { cloudIdentity: project } = integration
      const client = new containerV1.ClusterManagerClient()
      const [responseData] = await client.listClusters({
        projectId: project,
        zone: '-',
      })
      const clusters = responseData?.clusters || []

      // Add label for cluster
      for (const cluster of clusters) {
        const { id, resourceLabels } = cluster
        const rangeId = id.slice(0, 8)
        const postId = id.slice(8)

        if (
          resourceLabels[RESOURCE_LABEL_RANGE_ID] !== rangeId ||
          resourceLabels[RESOURCE_LABEL_POST_ID] !== postId
        ) {
          await client
            .setLabels({
              projectId: project,
              clusterId: cluster.name,
              resourceLabels: {
                [RESOURCE_LABEL_RANGE_ID]: rangeId,
                [RESOURCE_LABEL_POST_ID]: postId,
              },
              labelFingerprint: cluster.labelFingerprint,
              name: `projects/${project}/locations/${cluster.zone}/clusters/${cluster.name}`,
            })
            .catch((e) => this.logger.error(e))
        }
      }

      return clusters
    } catch (e) {
      this.logger.error(e)
      throw new BadRequestException(
        e,
        ErrorMessage.GCP_FAIL_TO_SYNC_K8S_CLUSTER,
      )
    }
  }
}
