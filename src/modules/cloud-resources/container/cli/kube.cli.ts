import { Logger } from '@nestjs/common'
import {
  KubeConfig,
  Cluster,
  Context,
  User,
  CoreV1Api,
} from '@kubernetes/client-node'

export class KubeCli {
  private readonly logger = new Logger(KubeCli.name)
  private readonly kc = new KubeConfig()
  private cluster: Cluster = null

  constructor(cluster: Cluster) {
    this.kc.addCluster(cluster)
    this.cluster = cluster
  }

  initGcpKubecli() {
    const context: Context = {
      name: this.cluster.name,
      cluster: this.cluster.name,
      user: this.cluster.name,
    }
    const user: User = {
      exec: {
        apiVersion: 'client.authentication.k8s.io/v1beta1',
        command: 'gke-gcloud-auth-plugin',
      },
      name: this.cluster.name,
    }
    this.kc.addContext(context)
    this.kc.addUser(user)
    this.kc.setCurrentContext(context.name)
    return this
  }

  initAwsKubecli(region: string, name: string) {
    const context: Context = {
      name: this.cluster.name,
      cluster: this.cluster.name,
      user: this.cluster.name,
    }
    const user: User = {
      exec: {
        apiVersion: 'client.authentication.k8s.io/v1beta1',
        args: [
          '--region',
          region,
          'eks',
          'get-token',
          '--cluster-name',
          name,
          '--output',
          'json',
        ],
        command: 'aws',
      },
      name: this.cluster.name,
    }
    this.kc.addContext(context)
    this.kc.addUser(user)
    this.kc.setCurrentContext(context.name)
    return this
  }

  getCoreV1Api(): CoreV1Api {
    return this.kc.makeApiClient(CoreV1Api)
  }
}
