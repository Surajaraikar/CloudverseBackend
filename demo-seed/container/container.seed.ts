export const CONTAINER_RESOURCE = {
  CLUSTER: 'CLUSTER',
  NODE: 'NODE',
  NAMESPACE: 'NAMESPACE',
  POD: 'POD',
}

export const CONTAINER_SEED = {
  AWS: {
    [CONTAINER_RESOURCE.CLUSTER]: {
      arn: 'arn:aws:eks:ap-southeast-1:507480834015:cluster/cloudverse-production-cluster',
      certificateAuthority: {
        data: 'LS0tLS1CRUdJTiBDRVJUSUZJQ0FURS0tLS0tCk1JSUMvakNDQWVhZ0F3SUJBZ0lCQURBTkJna3Foa2lHOXcwQkFRc0ZBREFWTVJNd0VRWURWUVFERXdwcmRXSmwKY201bGRHVnpNQjRYRFRJeU1USXdOVEExTURRek9Wb1hEVE15TVRJd01qQTFNRFF6T1Zvd0ZURVRNQkVHQTFVRQpBeE1LYTNWaVpYSnVaWFJsY3pDQ0FTSXdEUVlKS29aSWh2Y05BUUVCQlFBRGdnRVBBRENDQVFvQ2dnRUJBTVV0CkR0K2xjMGxGMk1JTlZCQm9oeFJjR0lZb3UwbG0vWnh0WEVuUUh0Q0lJSVJwREl2WW5hOTg3UTdXM3NxM0RMQmYKb1UwbVAwRXhVN0FEaFcxRGdRV0JzdGw5U29FMHFqL0tUOXNDamNDTmhOVUwrODMvSm82V2VVaVRCaUVnNHB3UApZQWxibjlzYktQL3pRTGp4dnQ5OXRIS2svQ3lqZ21idzFLeVJacVlBb01OaWlHc0twdXFRcDFJZHllU1IvVzVPCm5WWDVJYjFISmlnRXNXckt4cmNVbFBNWnJpandjbnVxVGM3S0FjdnZ4dytSUGVTSlloVlJvUVpyZXhNdmlCajIKSjVXdlNRV0ZzSkovMlc1WCtpRWRDQW5TeU5PODJwWDFPTkVvREdjSmJZYWVRamRjU0FnMGFsQkIzcHFyTzJUZgo4ajQzam1oZ1ZwcEFnMytkVWZjQ0F3RUFBYU5aTUZjd0RnWURWUjBQQVFIL0JBUURBZ0trTUE4R0ExVWRFd0VCCi93UUZNQU1CQWY4d0hRWURWUjBPQkJZRUZJTytDWGxXUzdOd3NWSlRkOWZMbnBxUDJmYndNQlVHQTFVZEVRUU8KTUF5Q0NtdDFZbVZ5Ym1WMFpYTXdEUVlKS29aSWh2Y05BUUVMQlFBRGdnRUJBSUdDa2YyS2lwWHBxcW0vc0dLdgozR0JRSUxpMnhKSnpFci9VbkZoNXBOZ2xLMktHcGlkamxKVGMyam1HRjRUd3h4SWFJTk5aVGFNSzlDankzcEtFCmljbm40b21nVjhQdU9CV2U5NEYzSGhzK3pqNFFHQzBuRTBWWGtZTXJDbFZiZkY2ZVZWcXNqL0JFZk51NENxdW0KQUJsSjU2SlNqNlYwN2lWL0NKOE4rN0VtQjdwSThWVk4xeHVZU1lRK0FiTitPNW90MmV0NkVFSDA1SEppcDFrdwo2Zjd1Yk1BdTFNWlRTb3Q2L29odVpCTkJyRUZ1cjdrOWpDNWplOUlnS1B6MDVqTXp5SW43aVFVNnllc084WDk4CjE4SllkajJQRC9JVWRFK0Rlc2lzWWlBRE4zUDcrWDdCOG9LZVdMd0ZlTENlYlZKWDFQNDBXRm9vbXpCbS9hcm8Kc1YwPQotLS0tLUVORCBDRVJUSUZJQ0FURS0tLS0tCg==',
      },
      createdAt: '2022-12-05T04:59:26.334Z',
      encryptionConfig: [
        {
          provider: {
            keyArn:
              'arn:aws:kms:ap-southeast-1:507480834015:key/0b86ec9b-0fee-4d1e-8add-eccc81c9c249',
          },
          resources: ['secrets'],
        },
      ],
      endpoint:
        'https://E72A3595A1E07A697E32D45C556E0C59.yl4.ap-southeast-1.eks.amazonaws.com',
      identity: {
        oidc: {
          issuer:
            'https://oidc.eks.ap-southeast-1.amazonaws.com/id/E72A3595A1E07A697E32D45C556E0C59',
        },
      },
      kubernetesNetworkConfig: {
        ipFamily: 'ipv4',
        serviceIpv4Cidr: '172.20.0.0/16',
      },
      logging: {
        clusterLogging: [
          {
            enabled: true,
            types: ['audit'],
          },
          {
            enabled: false,
            types: ['api', 'authenticator', 'controllerManager', 'scheduler'],
          },
        ],
      },
      name: 'cloudverse-production-cluster',
      platformVersion: 'eks.6',
      resourcesVpcConfig: {
        clusterSecurityGroupId: 'sg-0389569a4596c6984',
        endpointPrivateAccess: true,
        endpointPublicAccess: false,
        publicAccessCidrs: [],
        securityGroupIds: [],
        subnetIds: [
          'subnet-0665041ca13b1d5ca',
          'subnet-0c7f0314f7fa7ed0f',
          'subnet-04c6395f8f86e9bb7',
          'subnet-0bca7d33ab54425e6',
        ],
        vpcId: 'vpc-02e1f6cb9b0b37214',
      },
      roleArn: 'arn:aws:iam::507480834015:role/cloudverse-production-cluster',
      status: 'ACTIVE',
      tags: {
        env: 'production',
        'karpenter.sh/discovery': 'cloudverse-production-cluster',
        'cloudverse-aws-id':
          'arn:aws:eks:ap-southeast-1:507480834015:cluster/cloudverse-production-cluster',
      },
      version: '1.23',
    },
    [CONTAINER_RESOURCE.NODE]: {
      Tags: [
        { Key: 'k8s.io/cluster-autoscaler/enabled', Value: 'true' },
        {
          Key: 'aws:autoscaling:groupName',
          Value: 'eks-cloudverse-cluster-6cc34e31-94e5-8ebb-851d-c5c0b7a0d60b',
        },
        { Key: 'eks:nodegroup-name', Value: 'cloudverse-cluster' },
        { Key: 'kubernetes.io/cluster/cloudverse-cluster', Value: 'owned' },
        { Key: 'aws:ec2launchtemplate:version', Value: '1' },
        { Key: 'eks:cluster-name', Value: 'cloudverse-cluster' },
        { Key: 'cloudverse-aws-id', Value: 'i-05b932d619430857e' },
        { Key: 'aws:eks:cluster-name', Value: 'cloudverse-cluster' },
        { Key: 'aws:ec2launchtemplate:id', Value: 'lt-029c865d50fbcfc2e' },
        {
          Key: 'aws:ec2:fleet-id',
          Value: 'fleet-bd36710c-e52c-ee96-a6b8-27aa7ebbd027',
        },
        { Key: 'k8s.io/cluster-autoscaler/cloudverse-cluster', Value: 'owned' },
      ],
      State: { Code: 16, Name: 'running' },
      VpcId: 'vpc-0ef05855fdfdc27b8',
      ImageId: 'ami-08bacbe2ea2a93efa',
      SubnetId: 'subnet-05641c26fad1f83f2',
      Placement: {
        Tenancy: 'default',
        GroupName: '',
        AvailabilityZone: 'ap-southeast-1b',
      },
      CpuOptions: { CoreCount: 2, ThreadsPerCore: 1 },
      EnaSupport: true,
      Hypervisor: 'xen',
      InstanceId: 'i-05b932d619430857e',
      LaunchTime: '2023-03-02T03:28:08.000Z',
      Monitoring: { State: 'disabled' },
      ClientToken: 'fleet-bd36710c-e52c-ee96-a6b8-27aa7ebbd027-0',
      Architecture: 'x86_64',
      EbsOptimized: false,
      InstanceType: 't2.medium',
      ProductCodes: [],
      PublicDnsName: '',
      AmiLaunchIndex: 0,
      EnclaveOptions: { Enabled: false },
      PrivateDnsName: 'ip-10-0-60-67.ap-southeast-1.compute.internal',
      RootDeviceName: '/dev/xvda',
      RootDeviceType: 'ebs',
      SecurityGroups: [
        {
          GroupId: 'sg-08fa9dcbb801a53db',
          GroupName: 'eks-cluster-sg-cloudverse-cluster-538839373',
        },
      ],
      UsageOperation: 'RunInstances',
      MetadataOptions: {
        State: 'applied',
        HttpTokens: 'optional',
        HttpEndpoint: 'enabled',
        HttpProtocolIpv6: 'disabled',
        InstanceMetadataTags: 'disabled',
        HttpPutResponseHopLimit: 2,
      },
      PlatformDetails: 'Linux/UNIX',
      SourceDestCheck: true,
      PrivateIpAddress: '10.0.60.67',
      InstanceLifecycle: 'spot',
      NetworkInterfaces: [
        {
          VpcId: 'vpc-0ef05855fdfdc27b8',
          Groups: [
            {
              GroupId: 'sg-08fa9dcbb801a53db',
              GroupName: 'eks-cluster-sg-cloudverse-cluster-538839373',
            },
          ],
          Status: 'in-use',
          OwnerId: '071657481243',
          SubnetId: 'subnet-05641c26fad1f83f2',
          Attachment: {
            Status: 'attached',
            AttachTime: '2023-03-02T03:29:10.000Z',
            DeviceIndex: 1,
            AttachmentId: 'eni-attach-0d2772e2d6c7b9618',
            NetworkCardIndex: 0,
            DeleteOnTermination: true,
          },
          MacAddress: '06:ed:83:a9:a9:c6',
          Description: 'aws-K8S-i-05b932d619430857e',
          InterfaceType: 'interface',
          Ipv6Addresses: [],
          PrivateDnsName: 'ip-10-0-45-250.ap-southeast-1.compute.internal',
          SourceDestCheck: true,
          PrivateIpAddress: '10.0.45.250',
          NetworkInterfaceId: 'eni-0d0612a8d5111651c',
          PrivateIpAddresses: [
            {
              Primary: true,
              PrivateDnsName: 'ip-10-0-45-250.ap-southeast-1.compute.internal',
              PrivateIpAddress: '10.0.45.250',
            },
            {
              Primary: false,
              PrivateDnsName: 'ip-10-0-45-80.ap-southeast-1.compute.internal',
              PrivateIpAddress: '10.0.45.80',
            },
            {
              Primary: false,
              PrivateDnsName: 'ip-10-0-54-161.ap-southeast-1.compute.internal',
              PrivateIpAddress: '10.0.54.161',
            },
            {
              Primary: false,
              PrivateDnsName: 'ip-10-0-40-197.ap-southeast-1.compute.internal',
              PrivateIpAddress: '10.0.40.197',
            },
            {
              Primary: false,
              PrivateDnsName: 'ip-10-0-32-183.ap-southeast-1.compute.internal',
              PrivateIpAddress: '10.0.32.183',
            },
            {
              Primary: false,
              PrivateDnsName: 'ip-10-0-54-79.ap-southeast-1.compute.internal',
              PrivateIpAddress: '10.0.54.79',
            },
          ],
        },
        {
          VpcId: 'vpc-0ef05855fdfdc27b8',
          Groups: [
            {
              GroupId: 'sg-08fa9dcbb801a53db',
              GroupName: 'eks-cluster-sg-cloudverse-cluster-538839373',
            },
          ],
          Status: 'in-use',
          OwnerId: '071657481243',
          SubnetId: 'subnet-05641c26fad1f83f2',
          Attachment: {
            Status: 'attached',
            AttachTime: '2023-03-02T03:28:08.000Z',
            DeviceIndex: 0,
            AttachmentId: 'eni-attach-04b53b80b889a56a1',
            NetworkCardIndex: 0,
            DeleteOnTermination: true,
          },
          MacAddress: '06:a3:71:90:f5:58',
          Description: '',
          InterfaceType: 'interface',
          Ipv6Addresses: [],
          PrivateDnsName: 'ip-10-0-60-67.ap-southeast-1.compute.internal',
          SourceDestCheck: true,
          PrivateIpAddress: '10.0.60.67',
          NetworkInterfaceId: 'eni-0d4228605122aad2a',
          PrivateIpAddresses: [
            {
              Primary: true,
              PrivateDnsName: 'ip-10-0-60-67.ap-southeast-1.compute.internal',
              PrivateIpAddress: '10.0.60.67',
            },
            {
              Primary: false,
              PrivateDnsName: 'ip-10-0-43-192.ap-southeast-1.compute.internal',
              PrivateIpAddress: '10.0.43.192',
            },
            {
              Primary: false,
              PrivateDnsName: 'ip-10-0-35-195.ap-southeast-1.compute.internal',
              PrivateIpAddress: '10.0.35.195',
            },
            {
              Primary: false,
              PrivateDnsName: 'ip-10-0-35-119.ap-southeast-1.compute.internal',
              PrivateIpAddress: '10.0.35.119',
            },
            {
              Primary: false,
              PrivateDnsName: 'ip-10-0-58-40.ap-southeast-1.compute.internal',
              PrivateIpAddress: '10.0.58.40',
            },
            {
              Primary: false,
              PrivateDnsName: 'ip-10-0-38-15.ap-southeast-1.compute.internal',
              PrivateIpAddress: '10.0.38.15',
            },
          ],
        },
      ],
      HibernationOptions: { Configured: false },
      IamInstanceProfile: {
        Id: 'AIPARBLY6MQNY4GIQ2ETE',
        Arn: 'arn:aws:iam::071657481243:instance-profile/eks-6cc34e31-94e5-8ebb-851d-c5c0b7a0d60b',
      },
      MaintenanceOptions: { AutoRecovery: 'default' },
      VirtualizationType: 'hvm',
      BlockDeviceMappings: [
        {
          Ebs: {
            Status: 'attached',
            VolumeId: 'vol-071ecd8ed50a973d6',
            AttachTime: '2023-03-02T03:28:09.000Z',
            DeleteOnTermination: true,
          },
          DeviceName: '/dev/xvda',
        },
      ],
      PrivateDnsNameOptions: {
        HostnameType: 'ip-name',
        EnableResourceNameDnsARecord: false,
        EnableResourceNameDnsAAAARecord: false,
      },
      SpotInstanceRequestId: 'sir-m2spgjag',
      StateTransitionReason: '',
      UsageOperationUpdateTime: '2023-03-02T03:28:08.000Z',
      CapacityReservationSpecification: {
        CapacityReservationPreference: 'open',
      },
    },
    [CONTAINER_RESOURCE.NAMESPACE]: {},
    [CONTAINER_RESOURCE.POD]: {},
  },
  AZURE: {
    [CONTAINER_RESOURCE.CLUSTER]: {
      id: '/subscriptions/bdce689c-da06-435e-8c1a-78d5cd95db33/resourcegroups/cloudverse-dev/providers/Microsoft.ContainerService/managedClusters/cloudverse-aks',
      name: 'cloudverse-aks',
      type: 'Microsoft.ContainerService/ManagedClusters',
      tags: {
        env: 'dev',
        owner: 'cloudverse',
      },
      location: 'eastus',
      sku: {
        name: 'Basic',
        tier: 'Free',
      },
      identity: {
        principalId: 'a78480d8-1432-438c-afe8-5252b98032bf',
        tenantId: '7c112a6e-10e2-4e09-afc4-2e37bc60d821',
        type: 'SystemAssigned',
      },
      provisioningState: 'Succeeded',
      powerState: {
        code: 'Running',
      },
      maxAgentPools: 100,
      kubernetesVersion: '1.24.10',
      currentKubernetesVersion: '1.24.10',
      dnsPrefix: 'cloudverse-aks-dns',
      fqdn: 'cloudverse-aks-dns-2636240e.hcp.eastus.azmk8s.io',
      azurePortalFqdn:
        'cloudverse-aks-dns-2636240e.portal.hcp.eastus.azmk8s.io',
      agentPoolProfiles: [
        {
          count: 1,
          vmSize: 'Standard_B2s',
          osDiskSizeGB: 128,
          osDiskType: 'Managed',
          kubeletDiskType: 'OS',
          vnetSubnetID:
            '/subscriptions/bdce689c-da06-435e-8c1a-78d5cd95db33/resourceGroups/cloudverse-dev/providers/Microsoft.Network/virtualNetworks/cloudverse-dev-vnet/subnets/default',
          maxPods: 110,
          osType: 'Linux',
          osSKU: 'Ubuntu',
          maxCount: 2,
          minCount: 1,
          enableAutoScaling: true,
          type: 'VirtualMachineScaleSets',
          mode: 'System',
          orchestratorVersion: '1.24.10',
          currentOrchestratorVersion: '1.24.10',
          nodeImageVersion: 'AKSUbuntu-1804gen2containerd-202303.22.0',
          provisioningState: 'Succeeded',
          powerState: {
            code: 'Running',
          },
          enableNodePublicIP: false,
          scaleSetPriority: 'Regular',
          scaleSetEvictionPolicy: 'Delete',
          spotMaxPrice: -1,
          tags: {
            env: 'dev',
            owner: 'cloudverse',
          },
          enableFips: false,
          name: 'agentpool',
        },
        {
          count: 1,
          vmSize: 'Standard_D2lds_v5',
          osDiskSizeGB: 128,
          osDiskType: 'Managed',
          kubeletDiskType: 'OS',
          vnetSubnetID:
            '/subscriptions/bdce689c-da06-435e-8c1a-78d5cd95db33/resourceGroups/cloudverse-dev/providers/Microsoft.Network/virtualNetworks/cloudverse-dev-vnet/subnets/default',
          maxPods: 10,
          osType: 'Linux',
          osSKU: 'Ubuntu',
          maxCount: 1,
          minCount: 1,
          enableAutoScaling: true,
          scaleDownMode: 'Delete',
          type: 'VirtualMachineScaleSets',
          mode: 'User',
          orchestratorVersion: '1.24.10',
          currentOrchestratorVersion: '1.24.10',
          nodeImageVersion: 'AKSUbuntu-1804gen2containerd-202303.22.0',
          upgradeSettings: {},
          provisioningState: 'Succeeded',
          powerState: {
            code: 'Running',
          },
          enableNodePublicIP: false,
          scaleSetPriority: 'Spot',
          scaleSetEvictionPolicy: 'Delete',
          spotMaxPrice: -1,
          tags: {
            env: 'dev',
            owner: 'cloudverse',
            type: 'spot-vm',
          },
          nodeLabels: {
            'kubernetes.azure.com/scalesetpriority': 'spot',
          },
          nodeTaints: ['kubernetes.azure.com/scalesetpriority=spot:NoSchedule'],
          enableFips: false,
          name: 'spot',
        },
      ],
      windowsProfile: {
        adminUsername: 'azureuser',
        enableCSIProxy: true,
      },
      servicePrincipalProfile: {
        clientId: 'msi',
      },
      addonProfiles: {
        aciConnectorLinux: {
          enabled: true,
          config: {
            SubnetName: 'virtual-node-aci',
          },
          identity: {
            resourceId:
              '/subscriptions/bdce689c-da06-435e-8c1a-78d5cd95db33/resourcegroups/MC_cloudverse-dev_cloudverse-aks_eastus/providers/Microsoft.ManagedIdentity/userAssignedIdentities/aciconnectorlinux-cloudverse-aks',
            clientId: '537b3609-68d6-4126-876b-efb223ff6e81',
            objectId: '700af1a2-4f50-49f4-8032-bccc80623106',
          },
        },
        azureKeyvaultSecretsProvider: {
          enabled: false,
          config: null,
        },
        azurepolicy: {
          enabled: false,
          config: null,
        },
        httpApplicationRouting: {
          enabled: false,
          config: null,
        },
      },
      oidcIssuerProfile: {
        enabled: false,
      },
      nodeResourceGroup: 'MC_cloudverse-dev_cloudverse-aks_eastus',
      enableRbac: true,
      networkProfile: {
        networkPlugin: 'azure',
        podCidr: '10.244.0.0/16',
        serviceCidr: '10.0.0.0/16',
        dnsServiceIP: '10.0.0.10',
        dockerBridgeCidr: '172.17.0.1/16',
        outboundType: 'loadBalancer',
        loadBalancerSku: 'Standard',
        loadBalancerProfile: {
          managedOutboundIPs: {
            count: 1,
            countIPv6: 0,
          },
          effectiveOutboundIPs: [
            {
              id: '/subscriptions/bdce689c-da06-435e-8c1a-78d5cd95db33/resourceGroups/MC_cloudverse-dev_cloudverse-aks_eastus/providers/Microsoft.Network/publicIPAddresses/88ec6138-172c-4a91-b814-8de82fff3170',
            },
          ],
          allocatedOutboundPorts: 0,
          idleTimeoutInMinutes: 30,
        },
        serviceCidrs: ['10.0.0.0/16'],
        ipFamilies: ['IPv4'],
      },
      autoUpgradeProfile: {
        upgradeChannel: 'patch',
      },
      autoScalerProfile: {
        balanceSimilarNodeGroups: 'false',
        expander: 'random',
        maxEmptyBulkDelete: '10',
        maxGracefulTerminationSec: '600',
        maxNodeProvisionTime: '15m',
        maxTotalUnreadyPercentage: '45',
        newPodScaleUpDelay: '0s',
        okTotalUnreadyCount: '3',
        scanInterval: '10s',
        scaleDownDelayAfterAdd: '10m',
        scaleDownDelayAfterDelete: '10s',
        scaleDownDelayAfterFailure: '3m',
        scaleDownUnneededTime: '10m',
        scaleDownUnreadyTime: '20m',
        scaleDownUtilizationThreshold: '0.5',
        skipNodesWithLocalStorage: 'false',
        skipNodesWithSystemPods: 'true',
      },
      identityProfile: {
        kubeletidentity: {
          resourceId:
            '/subscriptions/bdce689c-da06-435e-8c1a-78d5cd95db33/resourcegroups/MC_cloudverse-dev_cloudverse-aks_eastus/providers/Microsoft.ManagedIdentity/userAssignedIdentities/cloudverse-aks-agentpool',
          clientId: 'fd3b17c5-81ac-4913-bfee-e906f4828a68',
          objectId: 'ffd1b172-4e90-4339-8fea-3aca59c4df53',
        },
      },
      disableLocalAccounts: false,
      securityProfile: {},
      storageProfile: {
        diskCSIDriver: {
          enabled: true,
        },
        fileCSIDriver: {
          enabled: true,
        },
        snapshotController: {
          enabled: true,
        },
      },
      workloadAutoScalerProfile: {},
    },
    [CONTAINER_RESOURCE.NODE]: {
      apiVersion: 'v1',
      kind: 'Node',
      metadata: {
        annotations: {
          'csi.volume.kubernetes.io/nodeid':
            '{"disk.csi.azure.com":"aks-spot-76818669-vmss000002","file.csi.azure.com":"aks-spot-76818669-vmss000002"}',
          'node.alpha.kubernetes.io/ttl': '0',
          'volumes.kubernetes.io/controller-managed-attach-detach': 'true',
        },
        creationTimestamp: '2023-04-05T09:26:02Z',
        labels: {
          agentpool: 'spot',
          'beta.kubernetes.io/arch': 'amd64',
          'beta.kubernetes.io/instance-type': 'Standard_D2lds_v5',
          'beta.kubernetes.io/os': 'linux',
          'failure-domain.beta.kubernetes.io/region': 'eastus',
          'failure-domain.beta.kubernetes.io/zone': '0',
          'kubernetes.azure.com/agentpool': 'spot',
          'kubernetes.azure.com/cluster':
            'MC_cloudverse-dev_cloudverse-aks_eastus',
          'kubernetes.azure.com/kubelet-identity-client-id':
            'fd3b17c5-81ac-4913-bfee-e906f4828a68',
          'kubernetes.azure.com/mode': 'user',
          'kubernetes.azure.com/node-image-version':
            'AKSUbuntu-1804gen2containerd-202303.22.0',
          'kubernetes.azure.com/os-sku': 'Ubuntu',
          'kubernetes.azure.com/role': 'agent',
          'kubernetes.azure.com/scalesetpriority': 'spot',
          'kubernetes.azure.com/storageprofile': 'managed',
          'kubernetes.azure.com/storagetier': 'Premium_LRS',
          'kubernetes.io/arch': 'amd64',
          'kubernetes.io/hostname': 'aks-spot-76818669-vmss000002',
          'kubernetes.io/os': 'linux',
          'kubernetes.io/role': 'agent',
          'node-role.kubernetes.io/agent': '',
          'node.kubernetes.io/instance-type': 'Standard_D2lds_v5',
          storageprofile: 'managed',
          storagetier: 'Premium_LRS',
          'topology.disk.csi.azure.com/zone': '',
          'topology.kubernetes.io/region': 'eastus',
          'topology.kubernetes.io/zone': '0',
        },
        name: 'aks-spot-76818669-vmss000002',
        resourceVersion: '22769399',
        uid: '0c8489ed-4348-42fb-9b9b-9baa4b247025',
      },
      spec: {
        providerID:
          'azure:///subscriptions/bdce689c-da06-435e-8c1a-78d5cd95db33/resourceGroups/mc_cloudverse-dev_cloudverse-aks_eastus/providers/Microsoft.Compute/virtualMachineScaleSets/aks-spot-76818669-vmss/virtualMachines/2',
        taints: [
          {
            effect: 'NoSchedule',
            key: 'kubernetes.azure.com/scalesetpriority',
            value: 'spot',
          },
        ],
      },
      status: {
        addresses: [
          {
            address: '10.224.0.4',
            type: 'InternalIP',
          },
          {
            address: 'aks-spot-76818669-vmss000002',
            type: 'Hostname',
          },
        ],
        allocatable: {
          cpu: '1900m',
          'ephemeral-storage': '119703055367',
          'hugepages-1Gi': '0',
          'hugepages-2Mi': '0',
          memory: '2209260Ki',
          pods: '10',
        },
        capacity: {
          cpu: '2',
          'ephemeral-storage': '129886128Ki',
          'hugepages-1Gi': '0',
          'hugepages-2Mi': '0',
          memory: '4025836Ki',
          pods: '10',
        },
        conditions: [
          {
            lastHeartbeatTime: '2023-04-11T00:06:05Z',
            lastTransitionTime: '2023-04-08T18:14:43Z',
            message: 'Filesystem is not read-only',
            reason: 'FilesystemIsNotReadOnly',
            status: 'False',
            type: 'ReadonlyFilesystem',
          },
          {
            lastHeartbeatTime: '2023-04-11T00:06:05Z',
            lastTransitionTime: '2023-04-08T18:14:43Z',
            message: 'container runtime service is up',
            reason: 'ContainerRuntimeIsUp',
            status: 'False',
            type: 'ContainerRuntimeProblem',
          },
          {
            lastHeartbeatTime: '2023-04-11T00:06:05Z',
            lastTransitionTime: '2023-04-08T18:14:43Z',
            message: 'kubelet service is up',
            reason: 'KubeletIsUp',
            status: 'False',
            type: 'KubeletProblem',
          },
          {
            lastHeartbeatTime: '2023-04-11T00:06:05Z',
            lastTransitionTime: '2023-04-08T18:14:43Z',
            message: 'Filesystem is healthy',
            reason: 'FilesystemIsOK',
            status: 'False',
            type: 'FilesystemCorruptionProblem',
          },
          {
            lastHeartbeatTime: '2023-04-11T00:06:05Z',
            lastTransitionTime: '2023-04-08T18:14:43Z',
            message: 'containerd is functioning properly',
            reason: 'NoFrequentContainerdRestart',
            status: 'False',
            type: 'FrequentContainerdRestart',
          },
          {
            lastHeartbeatTime: '2023-04-11T00:06:05Z',
            lastTransitionTime: '2023-04-08T18:14:43Z',
            message: 'kernel has no deadlock',
            reason: 'KernelHasNoDeadlock',
            status: 'False',
            type: 'KernelDeadlock',
          },
          {
            lastHeartbeatTime: '2023-04-11T00:06:05Z',
            lastTransitionTime: '2023-04-08T18:14:43Z',
            message: 'docker is functioning properly',
            reason: 'NoFrequentDockerRestart',
            status: 'False',
            type: 'FrequentDockerRestart',
          },
          {
            lastHeartbeatTime: '2023-04-11T00:06:05Z',
            lastTransitionTime: '2023-04-08T18:14:43Z',
            message: 'VM has no scheduled event',
            reason: 'NoVMEventScheduled',
            status: 'False',
            type: 'VMEventScheduled',
          },
          {
            lastHeartbeatTime: '2023-04-11T00:06:05Z',
            lastTransitionTime: '2023-04-08T18:14:43Z',
            message: 'node is functioning properly',
            reason: 'NoFrequentUnregisterNetDevice',
            status: 'False',
            type: 'FrequentUnregisterNetDevice',
          },
          {
            lastHeartbeatTime: '2023-04-11T00:06:05Z',
            lastTransitionTime: '2023-04-08T18:14:43Z',
            message: 'kubelet is functioning properly',
            reason: 'NoFrequentKubeletRestart',
            status: 'False',
            type: 'FrequentKubeletRestart',
          },
          {
            lastHeartbeatTime: '2023-04-11T00:09:03Z',
            lastTransitionTime: '2023-04-05T09:26:02Z',
            message: 'kubelet has sufficient memory available',
            reason: 'KubeletHasSufficientMemory',
            status: 'False',
            type: 'MemoryPressure',
          },
          {
            lastHeartbeatTime: '2023-04-11T00:09:03Z',
            lastTransitionTime: '2023-04-05T09:26:02Z',
            message: 'kubelet has no disk pressure',
            reason: 'KubeletHasNoDiskPressure',
            status: 'False',
            type: 'DiskPressure',
          },
          {
            lastHeartbeatTime: '2023-04-11T00:09:03Z',
            lastTransitionTime: '2023-04-05T09:26:02Z',
            message: 'kubelet has sufficient PID available',
            reason: 'KubeletHasSufficientPID',
            status: 'False',
            type: 'PIDPressure',
          },
          {
            lastHeartbeatTime: '2023-04-11T00:09:03Z',
            lastTransitionTime: '2023-04-05T09:26:12Z',
            message: 'kubelet is posting ready status. AppArmor enabled',
            reason: 'KubeletReady',
            status: 'True',
            type: 'Ready',
          },
        ],
        daemonEndpoints: {
          kubeletEndpoint: {
            Port: 10250,
          },
        },
        images: [
          {
            names: [
              'mcr.microsoft.com/azuremonitor/containerinsights/ciprod:ciprod01182023-095c864a',
            ],
            sizeBytes: 401310295,
          },
          {
            names: ['mcr.microsoft.com/oss/calico/cni:v3.23.3'],
            sizeBytes: 254912666,
          },
          {
            names: ['mcr.microsoft.com/oss/calico/node:v3.24.0'],
            sizeBytes: 242155228,
          },
          {
            names: [
              'mcr.microsoft.com/azuremonitor/containerinsights/ciprod/prometheus-collector/images:6.4.0-main-02-22-2023-3ee44b9e',
            ],
            sizeBytes: 235387297,
          },
          {
            names: [
              'mcr.microsoft.com/azuremonitor/containerinsights/ciprod/prometheus-collector/images:6.2.0-main-01-31-2023-e1e3858b',
            ],
            sizeBytes: 231209810,
          },
          {
            names: ['mcr.microsoft.com/oss/calico/node:v3.23.3'],
            sizeBytes: 210001116,
          },
          {
            names: ['mcr.microsoft.com/oss/calico/cni:v3.24.0'],
            sizeBytes: 197455452,
          },
          {
            names: ['mcr.microsoft.com/oss/tigera/operator:v1.23.8'],
            sizeBytes: 184105789,
          },
          {
            names: ['mcr.microsoft.com/oss/cilium/cilium:1.12.5.1'],
            sizeBytes: 167161797,
          },
          {
            names: ['mcr.microsoft.com/oss/cilium/cilium:1.12.5'],
            sizeBytes: 166719560,
          },
          {
            names: [
              'mcr.microsoft.com/aks/hcp/hcp-tunnel-front:master.220527.2',
            ],
            sizeBytes: 146994488,
          },
          {
            names: ['mcr.microsoft.com/oss/calico/kube-controllers:v3.23.3'],
            sizeBytes: 127665612,
          },
          {
            names: ['mcr.microsoft.com/oss/kubernetes/kube-proxy:v1.24.10.3'],
            sizeBytes: 123943958,
          },
          {
            names: [
              'mcr.microsoft.com/oss/kubernetes-csi/azuredisk-csi:v1.2.2.5',
            ],
            sizeBytes: 123925992,
          },
          {
            names: ['mcr.microsoft.com/oss/calico/typha:v3.23.3'],
            sizeBytes: 123064920,
          },
          {
            names: ['mcr.microsoft.com/containernetworking/azure-cns:v1.4.39'],
            sizeBytes: 108128135,
          },
          {
            names: [
              'mcr.microsoft.com/oss/kubernetes/ingress/nginx-ingress-controller:v1.2.1',
            ],
            sizeBytes: 107169290,
          },
          {
            names: ['mcr.microsoft.com/oss/calico/node:v3.8.9.5'],
            sizeBytes: 101794833,
          },
          {
            names: ['mcr.microsoft.com/containernetworking/azure-cns:v1.4.35'],
            sizeBytes: 101298296,
          },
          {
            names: [
              'mcr.microsoft.com/oss/kubernetes-csi/azuredisk-csi:v1.26.2.2',
            ],
            sizeBytes: 99405021,
          },
          {
            names: [
              'mcr.microsoft.com/oss/kubernetes-csi/azuredisk-csi:v1.26.2.1',
            ],
            sizeBytes: 98376266,
          },
          {
            names: ['mcr.microsoft.com/aks/acc/sgx-attestation:3.1'],
            sizeBytes: 98058501,
          },
          {
            names: ['mcr.microsoft.com/oss/kubernetes/exechealthz:1.2_v0.0.5'],
            sizeBytes: 94348102,
          },
          {
            names: ['mcr.microsoft.com/aks/hcp/tunnel-openvpn:master.220527.2'],
            sizeBytes: 92531564,
          },
          {
            names: ['mcr.microsoft.com/containernetworking/azure-npm:v1.4.32'],
            sizeBytes: 90048618,
          },
          {
            names: [
              'mcr.microsoft.com/oss/kubernetes-csi/azurefile-csi:v1.2.2',
            ],
            sizeBytes: 88551490,
          },
          {
            names: ['mcr.microsoft.com/aks/command/runtime:master.220211.1'],
            sizeBytes: 82792811,
          },
          {
            names: [
              'mcr.microsoft.com/oss/kubernetes-csi/azurefile-csi:v1.24.0',
            ],
            sizeBytes: 81899739,
          },
          {
            names: ['mcr.microsoft.com/oss/nvidia/k8s-device-plugin:v0.13.0.7'],
            sizeBytes: 80468007,
          },
          {
            names: [
              'mcr.microsoft.com/oss/kubernetes-csi/secrets-store/driver:v1.2.2.4',
            ],
            sizeBytes: 71938142,
          },
          {
            names: ['mcr.microsoft.com/oss/calico/kube-controllers:v3.24.0'],
            sizeBytes: 71347091,
          },
          {
            names: ['mcr.microsoft.com/containernetworking/cni-dropgz:v0.0.4'],
            sizeBytes: 68392344,
          },
          {
            names: ['mcr.microsoft.com/oss/tigera/operator:v1.28.0'],
            sizeBytes: 67441354,
          },
          {
            names: ['mcr.microsoft.com/containernetworking/cni-dropgz:v0.0.2'],
            sizeBytes: 67202663,
          },
          {
            names: ['mcr.microsoft.com/oss/calico/typha:v3.24.0'],
            sizeBytes: 65983776,
          },
          {
            names: [
              'mcr.microsoft.com/oss/kubernetes-csi/secrets-store/driver:v1.3.0.3',
            ],
            sizeBytes: 65378171,
          },
          {
            names: ['mcr.microsoft.com/oss/tigera/operator:v1.27.12'],
            sizeBytes: 64784076,
          },
          {
            names: [
              'mcr.microsoft.com/oss/kubernetes-csi/secrets-store/driver:v1.3.0.2',
            ],
            sizeBytes: 64348319,
          },
          {
            names: [
              'mcr.microsoft.com/oss/kubernetes-csi/secrets-store/driver:v1.2.2.5',
            ],
            sizeBytes: 64184727,
          },
          {
            names: ['mcr.microsoft.com/oss/calico/cni:v3.8.9.3'],
            sizeBytes: 63581323,
          },
          {
            names: [
              'mcr.microsoft.com/oss/azure/aad-pod-identity/nmi:v1.8.13.4',
            ],
            sizeBytes: 56803813,
          },
          {
            names: ['mcr.microsoft.com/oss/nginx/nginx:1.21.6'],
            sizeBytes: 56703094,
          },
          {
            names: [
              'mcr.microsoft.com/oss/kubernetes-csi/azuredisk-csi:v1.27.0',
            ],
            sizeBytes: 56451605,
          },
          {
            names: [
              'mcr.microsoft.com/oss/azure/aad-pod-identity/nmi:v1.8.13.3',
            ],
            sizeBytes: 55776257,
          },
          {
            names: [
              'mcr.microsoft.com/oss/kubernetes-csi/azurefile-csi:v1.26.1',
            ],
            sizeBytes: 46260621,
          },
          {
            names: ['mcr.microsoft.com/aks/acc/sgx-device-plugin:1.0'],
            sizeBytes: 42023095,
          },
          {
            names: [
              'mcr.microsoft.com/oss/kubernetes/autoscaler/cluster-proportional-autoscaler:1.8.5',
            ],
            sizeBytes: 41926181,
          },
          {
            names: [
              'mcr.microsoft.com/oss/kubernetes/kube-state-metrics:v2.6.0',
            ],
            sizeBytes: 39699428,
          },
          {
            names: [
              'mcr.microsoft.com/oss/open-policy-agent/gatekeeper:v3.11.0',
            ],
            sizeBytes: 35244552,
          },
          {
            names: [
              'mcr.microsoft.com/oss/open-policy-agent/gatekeeper:v3.10.0',
            ],
            sizeBytes: 35031619,
          },
        ],
        nodeInfo: {
          architecture: 'amd64',
          bootID: '0ac0e867-db61-4f16-a67e-05d21ce8be92',
          containerRuntimeVersion: 'containerd://1.6.18+azure-1',
          kernelVersion: '5.4.0-1104-azure',
          kubeProxyVersion: 'v1.24.10',
          kubeletVersion: 'v1.24.10',
          machineID: '90aa373113624ba7b28313da5fc612fa',
          operatingSystem: 'linux',
          osImage: 'Ubuntu 18.04.6 LTS',
          systemUUID: '4db0f376-3eaa-4746-a4b7-2723887103e4',
        },
      },
    },
    [CONTAINER_RESOURCE.NAMESPACE]: {
      apiVersion: 'v1',
      kind: 'Namespace',
      metadata: {
        creationTimestamp: '2023-04-03T07:51:31Z',
        labels: {
          'kubernetes.io/metadata.name': 'azure-vote',
        },
        name: 'azure-vote',
        resourceVersion: '4413',
        uid: '94055006-b006-420d-b6a8-16ff5d4cac07',
      },
      spec: {
        finalizers: ['kubernetes'],
      },
      status: {
        phase: 'Active',
      },
    },
    [CONTAINER_RESOURCE.POD]: {
      apiVersion: 'v1',
      kind: 'Pod',
      metadata: {
        annotations: {
          'checksum/client-cert':
            '4272fe06bf736cdc2c988a8643b7fc47e5141a549be4a662cf363ac65d551ba3',
          'checksum/service-account-key':
            'f0978d6ca7f4723b7c3c54f2b0250f8ca12a7038d7cb2fab17f4f9a424797100',
        },
        creationTimestamp: '2023-04-03T09:29:09Z',
        generateName: 'konnectivity-agent-75cd8f59c4-',
        labels: {
          app: 'konnectivity-agent',
          component: 'tunnel',
          'pod-template-hash': '75cd8f59c4',
        },
        name: 'konnectivity-agent-75cd8f59c4-86x59',
        namespace: 'kube-system',
        ownerReferences: [
          {
            apiVersion: 'apps/v1',
            blockOwnerDeletion: true,
            controller: true,
            kind: 'ReplicaSet',
            name: 'konnectivity-agent-75cd8f59c4',
            uid: '5e17c4af-e342-4063-870b-14f8f0483f7d',
          },
        ],
        resourceVersion: '31455',
        uid: '9b27365d-51e7-4027-930a-c405b5527b39',
      },
      spec: {
        affinity: {
          nodeAffinity: {
            preferredDuringSchedulingIgnoredDuringExecution: [
              {
                preference: {
                  matchExpressions: [
                    {
                      key: 'kubernetes.azure.com/mode',
                      operator: 'In',
                      values: ['system'],
                    },
                  ],
                },
                weight: 100,
              },
            ],
            requiredDuringSchedulingIgnoredDuringExecution: {
              nodeSelectorTerms: [
                {
                  matchExpressions: [
                    {
                      key: 'kubernetes.azure.com/cluster',
                      operator: 'Exists',
                    },
                    {
                      key: 'type',
                      operator: 'NotIn',
                      values: ['virtual-kubelet'],
                    },
                    {
                      key: 'kubernetes.io/os',
                      operator: 'In',
                      values: ['linux'],
                    },
                  ],
                },
              ],
            },
          },
          podAntiAffinity: {
            preferredDuringSchedulingIgnoredDuringExecution: [
              {
                podAffinityTerm: {
                  labelSelector: {
                    matchExpressions: [
                      {
                        key: 'app',
                        operator: 'In',
                        values: ['konnectivity-agent'],
                      },
                    ],
                  },
                  topologyKey: 'topology.kubernetes.io/zone',
                },
                weight: 10,
              },
              {
                podAffinityTerm: {
                  labelSelector: {
                    matchExpressions: [
                      {
                        key: 'app',
                        operator: 'In',
                        values: ['konnectivity-agent'],
                      },
                    ],
                  },
                  topologyKey: 'kubernetes.io/hostname',
                },
                weight: 5,
              },
            ],
          },
        },
        automountServiceAccountToken: false,
        containers: [
          {
            args: [
              '--proxy-server-host=kubernetes-for-testing-purposefor-amagi-assets-dis-dns-i16xux9q.hcp.eastasia.azmk8s.io',
              '--proxy-server-port=443',
              '--health-server-port=8082',
              '--keepalive-time=30s',
              '--agent-key=/certs/client.key',
              '--agent-cert=/certs/client.crt',
              '--ca-cert=/certs/ca.crt',
              '--alpn-proto=konnectivity',
              '-v=2',
            ],
            command: ['/proxy-agent'],
            env: [
              {
                name: 'KUBERNETES_PORT_443_TCP_ADDR',
                value:
                  'kubernetes-for-testing-purposefor-amagi-assets-dis-dns-i16xux9q.hcp.eastasia.azmk8s.io',
              },
              {
                name: 'KUBERNETES_PORT',
                value:
                  'tcp://kubernetes-for-testing-purposefor-amagi-assets-dis-dns-i16xux9q.hcp.eastasia.azmk8s.io:443',
              },
              {
                name: 'KUBERNETES_PORT_443_TCP',
                value:
                  'tcp://kubernetes-for-testing-purposefor-amagi-assets-dis-dns-i16xux9q.hcp.eastasia.azmk8s.io:443',
              },
              {
                name: 'KUBERNETES_SERVICE_HOST',
                value:
                  'kubernetes-for-testing-purposefor-amagi-assets-dis-dns-i16xux9q.hcp.eastasia.azmk8s.io',
              },
            ],
            image:
              'mcr.microsoft.com/oss/kubernetes/apiserver-network-proxy/agent:v0.0.33-hotfix.20221110',
            imagePullPolicy: 'IfNotPresent',
            livenessProbe: {
              failureThreshold: 3,
              httpGet: {
                path: '/ready',
                port: 8082,
                scheme: 'HTTP',
              },
              initialDelaySeconds: 30,
              periodSeconds: 60,
              successThreshold: 1,
              timeoutSeconds: 60,
            },
            name: 'konnectivity-agent',
            readinessProbe: {
              failureThreshold: 3,
              httpGet: {
                path: '/ready',
                port: 8082,
                scheme: 'HTTP',
              },
              periodSeconds: 10,
              successThreshold: 1,
              timeoutSeconds: 1,
            },
            resources: {
              limits: {
                cpu: '1',
                memory: '1Gi',
              },
              requests: {
                cpu: '20m',
                memory: '20Mi',
              },
            },
            terminationMessagePath: '/dev/termination-log',
            terminationMessagePolicy: 'File',
            volumeMounts: [
              {
                mountPath: '/certs',
                name: 'certs',
              },
            ],
          },
        ],
        dnsPolicy: 'Default',
        enableServiceLinks: true,
        nodeName: 'aks-agentpool-34492485-vmss000001',
        preemptionPolicy: 'PreemptLowerPriority',
        priority: 2000001000,
        priorityClassName: 'system-node-critical',
        restartPolicy: 'Always',
        schedulerName: 'default-scheduler',
        securityContext: {},
        serviceAccount: 'konnectivity-agent',
        serviceAccountName: 'konnectivity-agent',
        terminationGracePeriodSeconds: 30,
        tolerations: [
          {
            key: 'CriticalAddonsOnly',
            operator: 'Exists',
          },
          {
            effect: 'NoExecute',
            key: 'node.kubernetes.io/unreachable',
            operator: 'Exists',
            tolerationSeconds: 30,
          },
          {
            effect: 'NoExecute',
            key: 'node.kubernetes.io/not-ready',
            operator: 'Exists',
            tolerationSeconds: 30,
          },
          {
            effect: 'NoSchedule',
            key: 'node.kubernetes.io/memory-pressure',
            operator: 'Exists',
          },
        ],
        volumes: [
          {
            name: 'certs',
            secret: {
              defaultMode: 420,
              secretName: 'konnectivity-certs',
            },
          },
        ],
      },
      status: {
        conditions: [
          {
            lastProbeTime: null,
            lastTransitionTime: '2023-04-03T09:29:09Z',
            status: 'True',
            type: 'Initialized',
          },
          {
            lastProbeTime: null,
            lastTransitionTime: '2023-04-03T09:29:12Z',
            status: 'True',
            type: 'Ready',
          },
          {
            lastProbeTime: null,
            lastTransitionTime: '2023-04-03T09:29:12Z',
            status: 'True',
            type: 'ContainersReady',
          },
          {
            lastProbeTime: null,
            lastTransitionTime: '2023-04-03T09:29:09Z',
            status: 'True',
            type: 'PodScheduled',
          },
        ],
        containerStatuses: [
          {
            containerID:
              'containerd://df831b19cd1afc0b0f568f29089fe4fa5988c02e87c0ca4a54f0a52572ddc1fc',
            image:
              'mcr.microsoft.com/oss/kubernetes/apiserver-network-proxy/agent:v0.0.33-hotfix.20221110',
            imageID:
              'sha256:d8d8810820ff9043fe0dab5c9650a2bbc5763163206bb1720190378c463b6a27',
            lastState: {},
            name: 'konnectivity-agent',
            ready: true,
            restartCount: 0,
            started: true,
            state: {
              running: {
                startedAt: '2023-04-03T09:29:12Z',
              },
            },
          },
        ],
        hostIP: '10.224.0.4',
        phase: 'Running',
        podIP: '10.244.2.10',
        podIPs: [
          {
            ip: '10.244.2.10',
          },
        ],
        qosClass: 'Burstable',
        startTime: '2023-04-03T09:29:09Z',
      },
    },
  },
  GCP: {
    [CONTAINER_RESOURCE.CLUSTER]: {
      nodePools: [
        {
          locations: ['us-central1-b'],
          instanceGroupUrls: [
            'https://www.googleapis.com/compute/v1/projects/vng-cvt/zones/us-central1-b/instanceGroupManagers/gke-container-cluster-default-pool-417b9f92-grp',
          ],
          conditions: [],
          name: 'default-pool',
          config: {
            oauthScopes: [
              'https://www.googleapis.com/auth/devstorage.read_only',
              'https://www.googleapis.com/auth/logging.write',
              'https://www.googleapis.com/auth/monitoring',
              'https://www.googleapis.com/auth/servicecontrol',
              'https://www.googleapis.com/auth/service.management.readonly',
              'https://www.googleapis.com/auth/trace.append',
            ],
            tags: [],
            accelerators: [],
            taints: [],
            metadata: {
              'disable-legacy-endpoints': 'true',
            },
            labels: {},
            resourceLabels: {},
            machineType: 'e2-micro',
            diskSizeGb: 10,
            imageType: 'COS_CONTAINERD',
            localSsdCount: 0,
            serviceAccount: 'default',
            preemptible: false,
            diskType: 'pd-balanced',
            minCpuPlatform: '',
            workloadMetadataConfig: null,
            sandboxConfig: null,
            nodeGroup: '',
            reservationAffinity: null,
            shieldedInstanceConfig: {
              enableSecureBoot: false,
              enableIntegrityMonitoring: true,
            },
            linuxNodeConfig: null,
            kubeletConfig: null,
            bootDiskKmsKey: '',
            gcfsConfig: null,
            advancedMachineFeatures: null,
            gvnic: null,
            spot: false,
            confidentialNodes: null,
            loggingConfig: null,
            windowsNodeConfig: {
              osVersion: 'OS_VERSION_UNSPECIFIED',
            },
            localNvmeSsdBlockConfig: null,
            ephemeralStorageLocalSsdConfig: null,
          },
          initialNodeCount: 3,
          autoscaling: {
            enabled: false,
            minNodeCount: 0,
            maxNodeCount: 0,
            autoprovisioned: false,
            locationPolicy: 'LOCATION_POLICY_UNSPECIFIED',
            totalMinNodeCount: 0,
            totalMaxNodeCount: 0,
          },
          management: {
            autoUpgrade: true,
            autoRepair: true,
            upgradeOptions: null,
          },
          maxPodsConstraint: {
            maxPodsPerNode: '110',
          },
          podIpv4CidrSize: 24,
          networkConfig: {
            createPodRange: false,
            podRange: 'gke-container-cluster-pods-a0a3e53b',
            podIpv4CidrBlock: '10.36.0.0/14',
            enablePrivateNodes: false,
            _enablePrivateNodes: 'enablePrivateNodes',
          },
          selfLink:
            'https://container.googleapis.com/v1/projects/vng-cvt/zones/us-central1-b/clusters/container-cluster/nodePools/default-pool',
          version: '1.24.9-gke.3200',
          status: 'RUNNING',
          statusMessage: '',
          upgradeSettings: {
            maxSurge: 1,
            maxUnavailable: 0,
            strategy: 'SURGE',
            _strategy: 'strategy',
          },
          placementPolicy: null,
          updateInfo: null,
          etag: 'df82f721-f8dc-4c52-b7cf-7c0aba8846fc',
        },
      ],
      locations: ['us-central1-b'],
      instanceGroupUrls: [
        'https://www.googleapis.com/compute/v1/projects/vng-cvt/zones/us-central1-b/instanceGroupManagers/gke-container-cluster-default-pool-417b9f92-grp',
      ],
      conditions: [],
      resourceLabels: {
        cloudverse_post_id:
          '591948db98106af9326b676c5739104f414c4f9db4244bd5a38c6ebf',
        cloudverse_range_id: 'a0a3e53b',
      },
      name: 'container-cluster',
      description: '',
      initialNodeCount: 0,
      nodeConfig: {
        oauthScopes: [
          'https://www.googleapis.com/auth/devstorage.read_only',
          'https://www.googleapis.com/auth/logging.write',
          'https://www.googleapis.com/auth/monitoring',
          'https://www.googleapis.com/auth/servicecontrol',
          'https://www.googleapis.com/auth/service.management.readonly',
          'https://www.googleapis.com/auth/trace.append',
        ],
        tags: [],
        accelerators: [],
        taints: [],
        metadata: {
          'disable-legacy-endpoints': 'true',
        },
        labels: {},
        resourceLabels: {},
        machineType: 'e2-micro',
        diskSizeGb: 10,
        imageType: 'COS_CONTAINERD',
        localSsdCount: 0,
        serviceAccount: 'default',
        preemptible: false,
        diskType: 'pd-balanced',
        minCpuPlatform: '',
        workloadMetadataConfig: null,
        sandboxConfig: null,
        nodeGroup: '',
        reservationAffinity: null,
        shieldedInstanceConfig: {
          enableSecureBoot: false,
          enableIntegrityMonitoring: true,
        },
        linuxNodeConfig: null,
        kubeletConfig: null,
        bootDiskKmsKey: '',
        gcfsConfig: null,
        advancedMachineFeatures: null,
        gvnic: null,
        spot: false,
        confidentialNodes: null,
        loggingConfig: null,
        windowsNodeConfig: {
          osVersion: 'OS_VERSION_UNSPECIFIED',
        },
        localNvmeSsdBlockConfig: null,
        ephemeralStorageLocalSsdConfig: null,
      },
      masterAuth: {
        username: '',
        password: '',
        clientCertificateConfig: null,
        clusterCaCertificate:
          'LS0tLS1CRUdJTiBDRVJUSUZJQ0FURS0tLS0tCk1JSUVMVENDQXBXZ0F3SUJBZ0lSQVB3c29yQmFwQTZhdjIxZTkvNVR1Tnd3RFFZSktvWklodmNOQVFFTEJRQXcKTHpFdE1Dc0dBMVVFQXhNa1pUZzVZV1V4WmpjdE1EWTRaUzAwTURkbUxXRmlaalF0WWpabVl6YzRNRGd4WTJFMgpNQ0FYRFRJek1ESXlOVEF4TURreE1sb1lEekl3TlRNd01qRTNNREl3T1RFeVdqQXZNUzB3S3dZRFZRUURFeVJsCk9EbGhaVEZtTnkwd05qaGxMVFF3TjJZdFlXSm1OQzFpTm1aak56Z3dPREZqWVRZd2dnR2lNQTBHQ1NxR1NJYjMKRFFFQkFRVUFBNElCandBd2dnR0tBb0lCZ1FDeFJFOUxvM1dsVWkvK1VEVkxRaTlGaVNPeEFiTEdZa1p2MEpJSgpKZFA3Z0I2dFVlOFZMbklZMUNDZ01MTkN6bTloNzBlVzQ3MldzN3FpQVVIcE5IWC8zNENXZjNLMFVoSldlT3czCkFPb1lUYjJMVmVFUDhrQnRFOWErUzlXU0J3cXRIb1BTMXBuM082OWJoU3ZJc21BUkUveURwVm4vN2pWV0dOV2QKL0JSbkx6d1A2TnIvcERnVFduV3BGamFpTWI3Uk12NnlHVDJFMTkrZDlNdzg2aDJSUzBIY3F5SFpma3E3U3owbwpXdVhnWmc4TnFLTHZCbFB5QXhJQk85VG9rTCszdUZNVFNjWUs3RjB2SFFDQW9Fd1BCOXQ3Y1c1L1oxL1FtZURrCnA5R21lSElzRExkd3NjR05Gd2l6VVdhWDd0Ry9JTk5NczBvcjIyUS9Wa0NwZk1qdVh2aTZ5VEZJQU5Mak1XNm8KNFlHQ2Z1am5KZDRVcHY5ckYzUTFXTzByYnY0d04wSi8zWG96dWpWS0lUREtYY0tlVXQxN0tQQnZvb2R6TmR3NgpYWTNGdVRLb3N0c2ZKT3p2U1I4Z01WRHNyemh4UnphTSs5eEFxVkUvcmxXSEVzdXVrbE9iYXRVTmdiWUdma1UyCndRc0lmZFBIMnVsNFJrMzlobGdiQmZvbXhHTUNBd0VBQWFOQ01FQXdEZ1lEVlIwUEFRSC9CQVFEQWdJRU1BOEcKQTFVZEV3RUIvd1FGTUFNQkFmOHdIUVlEVlIwT0JCWUVGQ3hObU1aMFpBdFk3ZzUraEYzb3lXOUl3ZkRsTUEwRwpDU3FHU0liM0RRRUJDd1VBQTRJQmdRQ2NFMkV2WEhrbTAyZnZiWnNqeWk5LzZ1dzg1WXZBVi9jektJU1RxaElRCkpjbGZ5bzEyWFR1TVZNb0dnblZJWXM3S2lSREF5Z20zb2lrSFZDNnhDMVJlY1UxREZUazYzNHVMQlBKWHlNV2MKbnA4ZnhheHA5M1h1SzR2RVdYMlMxaTRvV3BIRjFNQlJlNzR2OHZBTElRV1BRVEZkczg3L1ZiZk9oTENBUFVxZQozdFJUdG83aEYya2k2Um9vVGNmbHlWZXlVUURjR1hvWElCejZBaUZHaUsveUtpVVdDczZYQXNhSUtzRHdXUTFPCkx4OURQcHEyS2FWT0lZMWYzU2x6MlpEdEtINEgxL0xmUG80VThGT0RaNmMzTWxVQXFjYTB4RU5IbGRsY3dzR2cKQkNxWDIvWXdPOHcvMnBmT1VsMUNpR1hOZVdYK3lhdDlMeVFlMlRqUmFQMDNpWkFsK05TRGJUWDZvbDZFZzlKRQppMitRSTZDNlFNMThFblpiR3RiblRwZGQ0VForb0xLRlRkcGFrZStmT3BHM3JIWnFaNFl5emRBR3VMc3ZTTEh3CnRBVFhMYmNQY2ppVkRldWNvb0gzV0dnLzFZZ2tMTjlXMGxaaHE5SzhBd2laaWFnOU9aMnhSVlhaT0FObzV1VnQKcnhRdjY2a0pwZVVJOWdERmxVSUF4aFE9Ci0tLS0tRU5EIENFUlRJRklDQVRFLS0tLS0K',
        clientCertificate: '',
        clientKey: '',
      },
      loggingService: 'logging.googleapis.com/kubernetes',
      monitoringService: 'monitoring.googleapis.com/kubernetes',
      network: 'default',
      clusterIpv4Cidr: '10.36.0.0/14',
      addonsConfig: {
        httpLoadBalancing: {
          disabled: false,
        },
        horizontalPodAutoscaling: {
          disabled: false,
        },
        kubernetesDashboard: {
          disabled: true,
        },
        networkPolicyConfig: {
          disabled: true,
        },
        cloudRunConfig: null,
        dnsCacheConfig: {
          enabled: false,
        },
        configConnectorConfig: null,
        gcePersistentDiskCsiDriverConfig: {
          enabled: true,
        },
        gcpFilestoreCsiDriverConfig: null,
        gkeBackupAgentConfig: null,
      },
      subnetwork: 'default',
      enableKubernetesAlpha: false,
      labelFingerprint: '73f53da5',
      legacyAbac: {
        enabled: false,
      },
      networkPolicy: null,
      ipAllocationPolicy: {
        useIpAliases: true,
        createSubnetwork: false,
        subnetworkName: '',
        clusterIpv4Cidr: '10.36.0.0/14',
        nodeIpv4Cidr: '',
        servicesIpv4Cidr: '10.34.16.0/20',
        clusterSecondaryRangeName: 'gke-container-cluster-pods-a0a3e53b',
        servicesSecondaryRangeName: 'gke-container-cluster-services-a0a3e53b',
        clusterIpv4CidrBlock: '10.36.0.0/14',
        nodeIpv4CidrBlock: '',
        servicesIpv4CidrBlock: '10.34.16.0/20',
        tpuIpv4CidrBlock: '',
        useRoutes: false,
        stackType: 'IPV4',
        ipv6AccessType: 'IPV6_ACCESS_TYPE_UNSPECIFIED',
        subnetIpv6CidrBlock: '',
        servicesIpv6CidrBlock: '',
      },
      masterAuthorizedNetworksConfig: {
        cidrBlocks: [],
        enabled: false,
        gcpPublicCidrsAccessEnabled: true,
        _gcpPublicCidrsAccessEnabled: 'gcpPublicCidrsAccessEnabled',
      },
      maintenancePolicy: {
        window: null,
        resourceVersion: 'e3b0c442',
      },
      binaryAuthorization: {
        enabled: false,
        evaluationMode: 'DISABLED',
      },
      autoscaling: {
        resourceLimits: [],
        autoprovisioningLocations: [],
        enableNodeAutoprovisioning: false,
        autoscalingProfile: 'BALANCED',
        autoprovisioningNodePoolDefaults: null,
      },
      networkConfig: {
        network: 'projects/vng-cvt/global/networks/default',
        subnetwork: 'projects/vng-cvt/regions/us-central1/subnetworks/default',
        enableIntraNodeVisibility: false,
        defaultSnatStatus: {
          disabled: false,
        },
        enableL4ilbSubsetting: false,
        datapathProvider: 'LEGACY_DATAPATH',
        privateIpv6GoogleAccess: 'PRIVATE_IPV6_GOOGLE_ACCESS_UNSPECIFIED',
        dnsConfig: null,
        serviceExternalIpsConfig: {
          enabled: false,
        },
        gatewayApiConfig: null,
      },
      defaultMaxPodsConstraint: {
        maxPodsPerNode: '110',
      },
      resourceUsageExportConfig: null,
      authenticatorGroupsConfig: {
        enabled: false,
        securityGroup: '',
      },
      privateClusterConfig: {
        enablePrivateNodes: false,
        enablePrivateEndpoint: false,
        masterIpv4CidrBlock: '',
        privateEndpoint: '10.128.0.10',
        publicEndpoint: '35.192.121.131',
        peeringName: '',
        masterGlobalAccessConfig: null,
        privateEndpointSubnetwork: '',
      },
      databaseEncryption: {
        keyName: '',
        state: 'DECRYPTED',
      },
      verticalPodAutoscaling: null,
      shieldedNodes: {
        enabled: true,
      },
      releaseChannel: {
        channel: 'REGULAR',
      },
      workloadIdentityConfig: null,
      costManagementConfig: null,
      notificationConfig: {
        pubsub: {
          enabled: false,
          topic: '',
          filter: null,
        },
      },
      confidentialNodes: null,
      identityServiceConfig: null,
      meshCertificates: null,
      selfLink:
        'https://container.googleapis.com/v1/projects/vng-cvt/zones/us-central1-b/clusters/container-cluster',
      zone: 'us-central1-b',
      endpoint: '35.192.121.131',
      initialClusterVersion: '1.24.9-gke.2000',
      currentMasterVersion: '1.24.9-gke.3200',
      currentNodeVersion: '1.24.9-gke.3200',
      createTime: '2023-02-25T02:09:11+00:00',
      status: 'RUNNING',
      statusMessage: '',
      nodeIpv4CidrSize: 0,
      servicesIpv4Cidr: '10.34.16.0/20',
      currentNodeCount: 3,
      expireTime: '',
      location: 'us-central1-b',
      enableTpu: false,
      tpuIpv4CidrBlock: '',
      autopilot: null,
      id: 'a0a3e53b591948db98106af9326b676c5739104f414c4f9db4244bd5a38c6ebf',
      loggingConfig: {
        componentConfig: {
          enableComponents: ['SYSTEM_COMPONENTS', 'WORKLOADS'],
        },
      },
      monitoringConfig: {
        componentConfig: {
          enableComponents: ['SYSTEM_COMPONENTS'],
        },
        managedPrometheusConfig: {
          enabled: false,
        },
      },
      nodePoolAutoConfig: {
        networkTags: null,
      },
      etag: '4d30ba06-fae6-45a3-a78a-c38882994ba8',
      nodePoolDefaults: {
        nodeConfigDefaults: {
          gcfsConfig: null,
          loggingConfig: {
            variantConfig: {
              variant: 'DEFAULT',
            },
          },
        },
      },
      _nodePoolDefaults: 'nodePoolDefaults',
    },
    [CONTAINER_RESOURCE.NODE]: {
      resourcePolicies: [],
      networkInterfaces: [
        {
          accessConfigs: [
            {
              kind: 'compute#accessConfig',
              _kind: 'kind',
              name: 'external-nat',
              _name: 'name',
              type: 'ONE_TO_ONE_NAT',
              _type: 'type',
              natIP: '34.170.159.195',
              _natIP: 'natIP',
              networkTier: 'PREMIUM',
              _networkTier: 'networkTier',
            },
          ],
          aliasIpRanges: [
            {
              ipCidrRange: '10.36.1.0/24',
              _ipCidrRange: 'ipCidrRange',
              subnetworkRangeName: 'gke-container-cluster-pods-a0a3e53b',
              _subnetworkRangeName: 'subnetworkRangeName',
            },
          ],
          ipv6AccessConfigs: [],
          kind: 'compute#networkInterface',
          _kind: 'kind',
          name: 'nic0',
          _name: 'name',
          networkIP: '10.128.0.16',
          _networkIP: 'networkIP',
          network:
            'https://www.googleapis.com/compute/v1/projects/vng-cvt/global/networks/default',
          _network: 'network',
          fingerprint: 'xsnEXvri4GQ=',
          _fingerprint: 'fingerprint',
          subnetwork:
            'https://www.googleapis.com/compute/v1/projects/vng-cvt/regions/us-central1/subnetworks/default',
          _subnetwork: 'subnetwork',
          stackType: 'IPV4_ONLY',
          _stackType: 'stackType',
        },
      ],
      disks: [
        {
          guestOsFeatures: [
            {
              type: 'SECURE_BOOT',
              _type: 'type',
            },
            {
              type: 'VIRTIO_SCSI_MULTIQUEUE',
              _type: 'type',
            },
            {
              type: 'GVNIC',
              _type: 'type',
            },
            {
              type: 'SEV_CAPABLE',
              _type: 'type',
            },
            {
              type: 'UEFI_COMPATIBLE',
              _type: 'type',
            },
          ],
          licenses: [
            'https://www.googleapis.com/compute/v1/projects/cos-cloud/global/licenses/cos-pcid',
            'https://www.googleapis.com/compute/v1/projects/gke-node-images/global/licenses/gke-node',
            'https://www.googleapis.com/compute/v1/projects/cos-cloud/global/licenses/cos',
            'https://www.googleapis.com/compute/v1/projects/cos-cloud-shielded/global/licenses/shielded-cos',
          ],
          boot: true,
          _boot: 'boot',
          kind: 'compute#attachedDisk',
          _kind: 'kind',
          mode: 'READ_WRITE',
          _mode: 'mode',
          type: 'PERSISTENT',
          _type: 'type',
          deviceName: 'persistent-disk-0',
          _deviceName: 'deviceName',
          index: 0,
          _index: 'index',
          source:
            'https://www.googleapis.com/compute/v1/projects/vng-cvt/zones/us-central1-b/disks/gke-container-cluster-default-pool-417b9f92-fs2h',
          _source: 'source',
          shieldedInstanceInitialState: {
            dbs: [
              {
                fileType: 'X509',
                _fileType: 'fileType',
                content:
                  'MIIEDTCCAvWgAwIBAgIQRtEbux4j2WDjYimBMkIBYjANBgkqhkiG9w0BAQsFADCBizELMAkGA1UEBhMCVVMxEzARBgNVBAgTCkNhbGlmb3JuaWExFjAUBgNVBAcTDU1vdW50YWluIFZpZXcxFDASBgNVBAoTC0dvb2dsZSBMTEMuMR8wHQYDVQQLExZDb250YWluZXIgT3B0aW1pemVkIE9TMRgwFgYDVQQDEw9VRUZJIERCIEtleSB2MTAwHhcNMjAwODA2MTk0ODU1WhcNMzAwODA0MTk0ODU1WjCBizELMAkGA1UEBhMCVVMxEzARBgNVBAgTCkNhbGlmb3JuaWExFjAUBgNVBAcTDU1vdW50YWluIFZpZXcxFDASBgNVBAoTC0dvb2dsZSBMTEMuMR8wHQYDVQQLExZDb250YWluZXIgT3B0aW1pemVkIE9TMRgwFgYDVQQDEw9VRUZJIERCIEtleSB2MTAwggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAwggEKAoIBAQDQzJHu5A61uBNU6UUUZ5MiXjXwy8Du44BHhisNBpi6cTVHZddJ85iNldE5cPL7hZFJP9n77KyFRCCLxT2CVDNkwMyE2jvJkTz2x2qWvJ-uIuL25Asfgbrv7t1h2Jn790ZLwb9U3qQvqMLvIh_cTtNLat0DaZJsdnJo1MTnFAWrYZZ19KB4j6JJpG_QBnQ-s8XibeSSoa_bMEQTn2OEQFeEcume3CeuZKzXyytMLKkV_z4z-CYddyRwkOFivWUHWq2nVecQQgdyDNWYxGnY4MNsTMYFfv-mhyRzMwhxBFMwMAaEwhTFWsIP6VNwrwIgQaDw3o1fUEuzavTfdNhULaJLAgMBAAGjazBpMA8GA1UdEwEB_wQFMAMBAf8wKQYDVR0OBCIEIEtOsnFY2N1KW7dg9Wd_GEcIwV_a-U2DCn5ZyUsGWickMCsGA1UdIwQkMCKAIEtOsnFY2N1KW7dg9Wd_GEcIwV_a-U2DCn5ZyUsGWickMA0GCSqGSIb3DQEBCwUAA4IBAQCOd9V3WYv589dVov5ZOYo4zSs5PXpts1_8sYvMwvzLBr46LaejfG7KjjIY665Cnik__Zy9N3ZS9-fEeGKrBPE8ClwC06QhLbWDSFIqj2y9qq5FyBW0k1no2UQBnvx4CnLw_BgU3eae0wjv1lpDIbMwxe3E_aucVmzaIX3O83cw2JL9lLm1Psum0L2VHDZSCTP24vzrWoXXo4USHO_tBt_NkYrdkQH5CqGJYtxzKRwHHKEar3vzsiW4DPzlW8kUjRual1eBOKT5YKGbrOA_PJXV9x_7v1f2uAIrqh3HyppDTaGJ7Lux1MDf_hKuwAFI5QJTy9NEojbuUk1tzB4ys_W8',
                _content: 'content',
              },
            ],
            dbxs: [
              {
                fileType: 'X509',
                _fileType: 'fileType',
                content:
                  'MIIEaDCCA1CgAwIBAgIJAKqfsrCdjyCoMA0GCSqGSIb3DQEBCwUAMH8xCzAJBgNVBAYTAlVTMRMwEQYDVQQIEwpDYWxpZm9ybmlhMRYwFAYDVQQHEw1Nb3VudGFpbiBWaWV3MRQwEgYDVQQKEwtHb29nbGUgTExDLjEUMBIGA1UECxMLQ2hyb21pdW0gT1MxFzAVBgNVBAMTDlVFRkkgREIgS2V5IHYxMB4XDTE4MTIwODAxMTk0MVoXDTI4MTIwNTAxMTk0MVowfzELMAkGA1UEBhMCVVMxEzARBgNVBAgTCkNhbGlmb3JuaWExFjAUBgNVBAcTDU1vdW50YWluIFZpZXcxFDASBgNVBAoTC0dvb2dsZSBMTEMuMRQwEgYDVQQLEwtDaHJvbWl1bSBPUzEXMBUGA1UEAxMOVUVGSSBEQiBLZXkgdjEwggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAwggEKAoIBAQCtZ9U4P5aWlBwiTocmkUjOn2XpvHUlUOnsnhvsm994hAb0MNk2d3fXa8Nz14v9JiBTSf70KU2Zhxb_bSN3KAIv-f7F2AuXte7U9SnzZ02UDmK4TU1bFQW67Y3Gc2hWprCHYEjiRQD4J3WPWhuZnAXqzXQk3uDWVPETi-G9KAM1R-yNxZfoEjfIKhLabDsWqDtnMSovObLoVfwTdnm0WCuYTFtY_CKNxuxeKuzDsC5Su9N3dSFbpGhXJjwUaXPLWY5MFIqIQNBfhmWzDd4PItXaXV3V44IqWTXclE2aSUqkwNrEZ1cRpHG4PYM1aHVmjcO_dWlvthcepTIMIEMAXg2LAgMBAAGjgeYwgeMwHQYDVR0OBBYEFNXbmmdkM0aIsPMyEIv25JRaOPA-MIGzBgNVHSMEgaswgaiAFNXbmmdkM0aIsPMyEIv25JRaOPA-oYGEpIGBMH8xCzAJBgNVBAYTAlVTMRMwEQYDVQQIEwpDYWxpZm9ybmlhMRYwFAYDVQQHEw1Nb3VudGFpbiBWaWV3MRQwEgYDVQQKEwtHb29nbGUgTExDLjEUMBIGA1UECxMLQ2hyb21pdW0gT1MxFzAVBgNVBAMTDlVFRkkgREIgS2V5IHYxggkAqp-ysJ2PIKgwDAYDVR0TBAUwAwEB_zANBgkqhkiG9w0BAQsFAAOCAQEAJ2vbNymAKTUbRvxnAohHozVUByrKHCq1o8b-bKrgv7Ch0X4itfG8Uwvt0xG7CTpl_Dno92MtpOpFv4ydqox-pP1kTsRcnFNggndXdjpGILIB94KmFiYJvB6RzocJsXsXBa0tULOR24qiB9f93kfITS7Ec60WjFfpgYKEnuEgcV0yBuZzAZbxo1uF4n1hhmVUnKtEI9pX-8geYIIqIYiwwT2jnhFogWw4PeSyg-HMR1CLwwJeH2XDa924LpgHFuR-AbikipAE2vIE0yqJzo0o4tn9-sRuMaQcZ4VQqIzMiniW5H7nGeoQY3ktHX5eq6x-4jFvdLnzzq_D4sS-UWHzOA==',
                _content: 'content',
              },
              {
                fileType: 'X509',
                _fileType: 'fileType',
                content:
                  'MIIEiTCCA3GgAwIBAgIJAOzm3xz71Vu6MA0GCSqGSIb3DQEBCwUAMIGJMQswCQYDVQQGEwJVUzETMBEGA1UECBMKQ2FsaWZvcm5pYTEWMBQGA1UEBxMNTW91bnRhaW4gVmlldzEUMBIGA1UEChMLR29vZ2xlIExMQy4xFDASBgNVBAsTC0Nocm9taXVtIE9TMSEwHwYDVQQDExhVRUZJIEtleSBFeGNoYW5nZSBLZXkgdjEwHhcNMTgxMjA4MDExOTQwWhcNMjgxMjA1MDExOTQwWjCBiTELMAkGA1UEBhMCVVMxEzARBgNVBAgTCkNhbGlmb3JuaWExFjAUBgNVBAcTDU1vdW50YWluIFZpZXcxFDASBgNVBAoTC0dvb2dsZSBMTEMuMRQwEgYDVQQLEwtDaHJvbWl1bSBPUzEhMB8GA1UEAxMYVUVGSSBLZXkgRXhjaGFuZ2UgS2V5IHYxMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAwg5hvVH6fJSBNji7ynBl1SQzWceL5P3ul6RcB-1s5wXqzXlIHiyRqBdj4hj2pLzpKJGmXWnerIwJOkdsFg7IwZpA4xHE1F-M8XlpuuUn_Xdfccef36ddZEUH6QLwNm96T89F4ujt0omJ-0GV37vBsxEY-hwR3O8XBgyx8TvvYxNnVyTgi19qQdb2ES8-yWJkebdzgugcmNf9K-55fnEiyxWtrvEQb2sowWIS3-b1I_BP85pW2pldh9yQWfb3OY2NJhGSbQSnLi3J0IhRXROEtAXCU4MLTq2cHOpGX0DtJP_g_jD1pnC1O6CCZgVycK4DgZXeDzOG_2Uimhr0y1rcewIDAQABo4HxMIHuMB0GA1UdDgQWBBQEqlpkrYWCzJe69eMUdF1byztBmzCBvgYDVR0jBIG2MIGzgBQEqlpkrYWCzJe69eMUdF1byztBm6GBj6SBjDCBiTELMAkGA1UEBhMCVVMxEzARBgNVBAgTCkNhbGlmb3JuaWExFjAUBgNVBAcTDU1vdW50YWluIFZpZXcxFDASBgNVBAoTC0dvb2dsZSBMTEMuMRQwEgYDVQQLEwtDaHJvbWl1bSBPUzEhMB8GA1UEAxMYVUVGSSBLZXkgRXhjaGFuZ2UgS2V5IHYxggkA7ObfHPvVW7owDAYDVR0TBAUwAwEB_zANBgkqhkiG9w0BAQsFAAOCAQEAWsd3mq0dADTD7Tx2uYcDeJcJHO0x91hO26p2cqUSox4wPgc4_xk5yiteMgDB5CWLwgcuneDAYYMO1PmktpEvLu9a82gCGxGiww-w78OJTOrs68VM1zB0jqA3X5EyVSwVJqi8idgrnnGsJAcSBosnUI8pNi9SDC3MRPE1q1EUjuDNjsE7t_ItBe-MSMWCH2hpG8unZ7uwWCRfAV3Fkdnq_S5HzDy6-kKyGdj-rprhVeDz2xSyMOlNIJig4uuqU166DTfoQA2TxnMG_TuHt69Z4uZcVwx_HwPs2-vUCCYqZDwuuHKNIEm8kIK8sSPSsp22sC8h-7Klb8wj_d0lzShgkg==',
                _content: 'content',
              },
              {
                fileType: 'X509',
                _fileType: 'fileType',
                content:
                  'MIID0zCCArugAwIBAgIJANuXsNG_1HHxMA0GCSqGSIb3DQEBCwUAMH8xCzAJBgNVBAYTAlVTMRMwEQYDVQQIDApDYWxpZm9ybmlhMRYwFAYDVQQHDA1Nb3VudGFpbiBWaWV3MRQwEgYDVQQKDAtHb29nbGUgTExDLjEUMBIGA1UECwwLQ2hyb21pdW0gT1MxFzAVBgNVBAMMDlVFRkkgREIgS2V5IHYxMCAXDTE4MDQyNzE1MDYzN1oYDzIyMTgwMzEwMTUwNjM3WjB_MQswCQYDVQQGEwJVUzETMBEGA1UECAwKQ2FsaWZvcm5pYTEWMBQGA1UEBwwNTW91bnRhaW4gVmlldzEUMBIGA1UECgwLR29vZ2xlIExMQy4xFDASBgNVBAsMC0Nocm9taXVtIE9TMRcwFQYDVQQDDA5VRUZJIERCIEtleSB2MTCCASIwDQYJKoZIhvcNAQEBBQADggEPADCCAQoCggEBALWzFg8obysKXCjnbBTpAM8dMFC2pHX7GpwESNG-FYQI218Y1Ao1p5BttGqPoU5lGNeYUXxgxIqfN18ALHH10gRCRfqbC54faPU1lMr0e0jvi67GgGztyLl4ltAgK7HHTHmtZwghYNS45pKz_LFGm-TlKg-HPZBFT9GtbjRZe5IS2xdKkWM_sPA8qXwzvqmLN3OQckf0KchSUQmB3-wh4vYFV2TEjz10oR0FZO8LFFOOeooukcRDYy219XrdM21APnfszHmfKhzAFddOcYdwKwOL-w9TKVUwCIM70GL_YOtywA17mQkEm0ON79oyQ0daDlZ0ngDxC8xUIASYsRRPOkkCAwEAAaNQME4wHQYDVR0OBBYEFFO6MYgG9CvYp6qAqn_Jm-MANGpvMB8GA1UdIwQYMBaAFFO6MYgG9CvYp6qAqn_Jm-MANGpvMAwGA1UdEwQFMAMBAf8wDQYJKoZIhvcNAQELBQADggEBAIGyOB_3oFo6f3WoFrdBzimb_weH8hejtCggpcL-8Wdex9VRl5MKi_1GlGbietMDsr1alwdaagam9RafuIQplohTSBnQrU-u-LbtRlCF9C25GDQ70S0QlxAQmt41Sc7kSFTPm6BHauF3b_Raf9AX30MamptoXoAhgMnHAitCn6yCOsRJ_d1t04lqsiqefhf26xItvRnkuxG7-IQnbyGFCGPcjFNAE1thLpL_6y_dprVwTLsvZnsWYj-1Gg1yUkOnCN8Kl3Q3RDVqo98mORUc0bKB-B8_FQsbtmzbb-29nXQJW1FJx0ejqJyDGGBPHAGpwEJTVB3mwWXzBU6Ny7T3dlk=',
                _content: 'content',
              },
              {
                fileType: 'X509',
                _fileType: 'fileType',
                content:
                  'MIID6TCCAtGgAwIBAgIJAKgdcZ45rGMDMA0GCSqGSIb3DQEBCwUAMIGJMQswCQYDVQQGEwJVUzETMBEGA1UECAwKQ2FsaWZvcm5pYTEWMBQGA1UEBwwNTW91bnRhaW4gVmlldzEUMBIGA1UECgwLR29vZ2xlIExMQy4xFDASBgNVBAsMC0Nocm9taXVtIE9TMSEwHwYDVQQDDBhVRUZJIEtleSBFeGNoYW5nZSBLZXkgdjEwIBcNMTgwNDI3MTUwNjM3WhgPMjIxODAzMTAxNTA2MzdaMIGJMQswCQYDVQQGEwJVUzETMBEGA1UECAwKQ2FsaWZvcm5pYTEWMBQGA1UEBwwNTW91bnRhaW4gVmlldzEUMBIGA1UECgwLR29vZ2xlIExMQy4xFDASBgNVBAsMC0Nocm9taXVtIE9TMSEwHwYDVQQDDBhVRUZJIEtleSBFeGNoYW5nZSBLZXkgdjEwggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAwggEKAoIBAQCbIdHPMQZZU68jI5kz5rmwvo-DQZZJ5amRnAUnBpNllhNQB6TaLUS_D9TIo_0X1e8T21Xk4Pf3D5ckbuQxsJzQ5OVEOb59sJ9AhjVUoxQxuVW-iBzD0mWbxKf2cASy2YRIEcaAAI5QT2SwO8gZy_G8LwAk-vO0vIbynN0WuFLl1Dp2cMQ3CxLSPH-QPSZyGd6o6ewUU9JzboppujXpk43EQH5ZJE_wJb_ujUFWcFzKHb_EkV1hI1TmBJ1-vR2kao4_1hQO6k1zLUR-MyBHY0SRU2OQxBpSez-qt7oItMBc1EanXvq9tqx0ndCTmXQYQplT5wtkPbE9sd5zwbDt8btHAgMBAAGjUDBOMB0GA1UdDgQWBBS5Tmmv3JM8w1mfP9V5xAIdjBhb7TAfBgNVHSMEGDAWgBS5Tmmv3JM8w1mfP9V5xAIdjBhb7TAMBgNVHRMEBTADAQH_MA0GCSqGSIb3DQEBCwUAA4IBAQB9BRTP37ik4jF2BmJJspMA6NHS7mxIckFCYKl-TO8zGFd3mlA6dnEw5WY-tUcBNJpAaHNJV_rzagGPpWMIoy-nAaLSSpnyhEXYTnQvzejYRijN3N0V9tmM0qgViHNBqTxdfcwlst5OUesGHPqgBOt5RRu5OGJ0rkuymWwxHOKIw43hz5FW7vhumbtJ3iy8HSFQIjSYMkr0sOzJhmvnHlpZ4pOoPNyNA9DM6smriH-2-MnJFM9w8bg6zsV5X-6KL464_FuXL_X_IWmAsAbi8Ge8ZMJjEaDrF1qkD4aLvu0MshzEdvrvQO-3Gn3Lmi_RYKR0HKZp7jXTySj76sxt9QK4',
                _content: 'content',
              },
            ],
            keks: [
              {
                fileType: 'X509',
                _fileType: 'fileType',
                content:
                  'MIIEIjCCAwqgAwIBAgIRAKxVeWkn5a0pF1C0o_HUM6owDQYJKoZIhvcNAQELBQAwgZUxCzAJBgNVBAYTAlVTMRMwEQYDVQQIEwpDYWxpZm9ybmlhMRYwFAYDVQQHEw1Nb3VudGFpbiBWaWV3MRQwEgYDVQQKEwtHb29nbGUgTExDLjEfMB0GA1UECxMWQ29udGFpbmVyIE9wdGltaXplZCBPUzEiMCAGA1UEAxMZVUVGSSBLZXkgRXhjaGFuZ2UgS2V5IHYxMDAeFw0yMDA4MDYxOTQ4NTBaFw0zMDA4MDQxOTQ4NTBaMIGVMQswCQYDVQQGEwJVUzETMBEGA1UECBMKQ2FsaWZvcm5pYTEWMBQGA1UEBxMNTW91bnRhaW4gVmlldzEUMBIGA1UEChMLR29vZ2xlIExMQy4xHzAdBgNVBAsTFkNvbnRhaW5lciBPcHRpbWl6ZWQgT1MxIjAgBgNVBAMTGVVFRkkgS2V5IEV4Y2hhbmdlIEtleSB2MTAwggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAwggEKAoIBAQC6ZCJ4Oldm1z3gwwAjWqiHRMFrXPwq0XmVmLWoaGUBzeL41VwHK76iQTxl11HYhqaAr_0nmVQAM3M6so6cmydd7l1RPYJpZ3Shy3qO4xxgy30kp4zW00m9EVEdkmh9-9zi_G89uutz7wOb34M2Wrybwa7D5U102DmSoJAoq5z2YrvpjZoGLRGqBBP6A1l-_gRGMAgUMqKbhD1HF1VKXZnIGq9UJcpHhRvQxOG3nlVWk6z8dH-Rnp_9YfEPRORAUF5PUnUL5-I3wr5derIIoeYxc7G2ZuTyRWsF9WVyZ7OquYwxAY4l4xkDJpAvSomHkbfNgtCZyTm2pMIkRou0up5lAgMBAAGjazBpMA8GA1UdEwEB_wQFMAMBAf8wKQYDVR0OBCIEINDkWV5HwgIi6aogGQUbZwWC5Es_Vx9SX5kG8i1xiXxKMCsGA1UdIwQkMCKAINDkWV5HwgIi6aogGQUbZwWC5Es_Vx9SX5kG8i1xiXxKMA0GCSqGSIb3DQEBCwUAA4IBAQCOTmuK7QQ4sP_8qYI2-bkvbQg1Vpq0W_aWtm0AQDw2iEVgfIq8JxNHu61ZhkmBiEhsdaaj7bYt_8owpvxfRnmzMPhQ6iB51vkExjWipD9spgSb8tfp0te6MqTT3omyYI9x4L13wn9ufZtlhZXlVgbjUN1QyevHwNt7Kms8Nd9Jbk9JCV9JoOIjkBpUjpCWCDfdGDD-iGIPzGdS-KjrNiA4udnzkdkO83dFMMvu69a1snCRUshNvHBNPbPRwbRYV9lS_QTwfft7EgbNF0455gblZbejvGJgR1Vhyen0jIPouVWxXe0X7AnGK8Mc3DUQBPVGT4ZR0WChbcwiOavh2t2X',
                _content: 'content',
              },
            ],
            pk: {
              fileType: 'X509',
              _fileType: 'fileType',
              content:
                'MIIEGTCCAwGgAwIBAgIQYB8C9RH--O1hXkpp2FVSXjANBgkqhkiG9w0BAQsFADCBkTELMAkGA1UEBhMCVVMxEzARBgNVBAgTCkNhbGlmb3JuaWExFjAUBgNVBAcTDU1vdW50YWluIFZpZXcxFDASBgNVBAoTC0dvb2dsZSBMTEMuMR8wHQYDVQQLExZDb250YWluZXIgT3B0aW1pemVkIE9TMR4wHAYDVQQDExVVRUZJIFBsYXRmb3JtIEtleSB2MTAwHhcNMjAwODA2MTk0ODQ0WhcNMzAwODA0MTk0ODQ0WjCBkTELMAkGA1UEBhMCVVMxEzARBgNVBAgTCkNhbGlmb3JuaWExFjAUBgNVBAcTDU1vdW50YWluIFZpZXcxFDASBgNVBAoTC0dvb2dsZSBMTEMuMR8wHQYDVQQLExZDb250YWluZXIgT3B0aW1pemVkIE9TMR4wHAYDVQQDExVVRUZJIFBsYXRmb3JtIEtleSB2MTAwggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAwggEKAoIBAQClSQ15LUf193eJfM6b5etGgz8auvdI72Cclo3fHvwXBzsm5T1QamwYAqrCTcS7MxauCTkmkXTS9ejM4NNpQWF6KG82nR88vRyKO_MnSNL8ZP-rtRu0p1X_mUYXwi0_nPkyPKLR2QJ9H2EOrw_RChWvwnu281WtfUPCYs2t2SjBCF_mgzZI8o3s8wOtL8y-Dmi9T0bGO1wYX2okz51PKbhgVGQA7KJRmeekIxEkiN7GOb_2VQqcdM9c846OlC-8abwgDvrL3YqKqhw8DnSM2AbNpZIgUTd1Ut3X-PWXVKBj3qdxjAyRez8dPWymXDji-CBoBzLsWEkUW87S1coggOABAgMBAAGjazBpMA8GA1UdEwEB_wQFMAMBAf8wKQYDVR0OBCIEIMk0-K2sxOjtSpl-2pXmBWwwvSMGEIThmdDsSxQk2XZQMCsGA1UdIwQkMCKAIMk0-K2sxOjtSpl-2pXmBWwwvSMGEIThmdDsSxQk2XZQMA0GCSqGSIb3DQEBCwUAA4IBAQA7Pmaixb0FuDtpesNGvaBkTGWWMO7bDtx4rQom7zprEnliFJZung08FS3r73ob1urH0lzZm9022nRp8xqcSGk3wDkE9xQppWhvjhf6SOHdwM9_OxVq6no_BPz1PkRYsg4V07cgYPCtp7Ck7ZBI7m3MbLUyg8EG14_tvjKX9Xh2h0FSGuGg8_jjGYCGDtaSPkXBpAWurZ5mC2o9CzGaBJR4f_51I5C2AfHMG0H5T0Kehuyb_IzX9mAwArGmt62e4T9SxdP7LZUNPMEzOrhW1RzXvsD6Vod4uA9h2n_lbZHiBBExM2PMwuoobb-io-W0ARL4OCN5jah0a7q1ax6UYJK-',
              _content: 'content',
            },
            _pk: 'pk',
          },
          _shieldedInstanceInitialState: 'shieldedInstanceInitialState',
          architecture: 'X86_64',
          _architecture: 'architecture',
          diskSizeGb: '10',
          _diskSizeGb: 'diskSizeGb',
          autoDelete: true,
          _autoDelete: 'autoDelete',
          interface: 'SCSI',
          _interface: 'interface',
        },
      ],
      serviceAccounts: [
        {
          scopes: [
            'https://www.googleapis.com/auth/devstorage.read_only',
            'https://www.googleapis.com/auth/logging.write',
            'https://www.googleapis.com/auth/monitoring',
            'https://www.googleapis.com/auth/servicecontrol',
            'https://www.googleapis.com/auth/service.management.readonly',
            'https://www.googleapis.com/auth/trace.append',
          ],
          email: '559504313679-compute@developer.gserviceaccount.com',
          _email: 'email',
        },
      ],
      guestAccelerators: [],
      labels: {
        cloudverse_post_id:
          '591948db98106af9326b676c5739104f414c4f9db4244bd5a38c6ebf',
        cloudverse_range_id: 'a0a3e53b',
        'goog-gke-node': '',
      },
      id: '3021699303401858949',
      _id: 'id',
      kind: 'compute#instance',
      _kind: 'kind',
      name: 'gke-container-cluster-default-pool-417b9f92-fs2h',
      _name: 'name',
      tags: {
        items: ['gke-container-cluster-a0a3e53b-node'],
        fingerprint: 'CdOZBzMbjrk=',
        _fingerprint: 'fingerprint',
      },
      _tags: 'tags',
      zone: 'zones/us-central1-b',
      _zone: 'zone',
      shieldedInstanceConfig: {
        enableSecureBoot: false,
        _enableSecureBoot: 'enableSecureBoot',
        enableVtpm: true,
        _enableVtpm: 'enableVtpm',
        enableIntegrityMonitoring: true,
        _enableIntegrityMonitoring: 'enableIntegrityMonitoring',
      },
      _shieldedInstanceConfig: 'shieldedInstanceConfig',
      creationTimestamp: '2023-02-27T22:04:27.485-08:00',
      _creationTimestamp: 'creationTimestamp',
      metadata: {
        items: [
          {
            key: 'instance-template',
            _key: 'key',
            value:
              'projects/559504313679/global/instanceTemplates/gke-container-cluster-default-pool-5e4bc6d2',
            _value: 'value',
          },
          {
            key: 'created-by',
            _key: 'key',
            value:
              'projects/559504313679/zones/us-central1-b/instanceGroupManagers/gke-container-cluster-default-pool-417b9f92-grp',
            _value: 'value',
          },
          {
            key: 'serial-port-logging-enable',
            _key: 'key',
            value: 'true',
            _value: 'value',
          },
          {
            key: 'kube-labels',
            _key: 'key',
            value:
              'cloud.google.com/gke-boot-disk=pd-balanced,cloud.google.com/gke-container-runtime=containerd,cloud.google.com/gke-cpu-scaling-level=2,cloud.google.com/gke-logging-variant=DEFAULT,cloud.google.com/gke-max-pods-per-node=110,cloud.google.com/gke-nodepool=default-pool,cloud.google.com/gke-os-distribution=cos,cloud.google.com/machine-family=e2,cloud.google.com/private-node=false',
            _value: 'value',
          },
          {
            key: 'google-compute-enable-pcid',
            _key: 'key',
            value: 'true',
            _value: 'value',
          },
          {
            key: 'kubelet-config',
            _key: 'key',
            value:
              'apiVersion: kubelet.config.k8s.io/v1beta1\nauthentication:\n  anonymous:\n    enabled: false\n  webhook:\n    enabled: true\n  x509:\n    clientCAFile: /etc/srv/kubernetes/pki/ca-certificates.crt\nauthorization:\n  mode: Webhook\ncgroupRoot: /\nclusterDNS:\n- 10.34.16.10\nclusterDomain: cluster.local\nenableDebuggingHandlers: true\nevictionHard:\n  memory.available: 100Mi\n  nodefs.available: 10%\n  nodefs.inodesFree: 5%\n  pid.available: 10%\nfeatureGates:\n  CSIMigrationGCE: true\n  DynamicKubeletConfig: false\n  ExecProbeTimeout: false\n  InTreePluginAWSUnregister: true\n  InTreePluginAzureDiskUnregister: true\n  InTreePluginOpenStackUnregister: true\n  InTreePluginvSphereUnregister: true\n  RotateKubeletServerCertificate: true\nkernelMemcgNotification: true\nkind: KubeletConfiguration\nkubeReserved:\n  cpu: 1060m\n  ephemeral-storage: 5Gi\n  memory: 256Mi\nreadOnlyPort: 10255\nserverTLSBootstrap: true\nstaticPodPath: /etc/kubernetes/manifests\n',
            _value: 'value',
          },
          {
            key: 'kubeconfig',
            _key: 'key',
            value:
              "apiVersion: v1\nkind: Config\nclusters:\n- cluster:\n    server: https://10.128.0.10\n    certificate-authority: '/etc/srv/kubernetes/pki/ca-certificates.crt'\n  name: default-cluster\ncontexts:\n- context:\n    cluster: default-cluster\n    namespace: default\n    user: exec-plugin-auth\n  name: default-context\ncurrent-context: default-context\nusers:\n- name: exec-plugin-auth\n  user:\n    exec:\n      apiVersion: \"client.authentication.k8s.io/v1beta1\"\n      command: '/home/kubernetes/bin/gke-exec-auth-plugin'\n      args: [\"--cache-dir\", '/var/lib/kubelet/pki/']\n",
            _value: 'value',
          },
          {
            key: 'cluster-name',
            _key: 'key',
            value: 'container-cluster',
            _value: 'value',
          },
          {
            key: 'gci-update-strategy',
            _key: 'key',
            value: 'update_disabled',
            _value: 'value',
          },
          {
            key: 'gci-metrics-enabled',
            _key: 'key',
            value: 'true',
            _value: 'value',
          },
          {
            key: 'configure-sh',
            _key: 'key',
            value:
              '#!/usr/bin/env bash\n\n# Copyright 2016 The Kubernetes Authors.\n#\n# Licensed under the Apache License, Version 2.0 (the "License");\n# you may not use this file except in compliance with the License.\n# You may obtain a copy of the License at\n#\n#     http://www.apache.org/licenses/LICENSE-2.0\n#\n# Unless required by applicable law or agreed to in writing, software\n# distributed under the License is distributed on an "AS IS" BASIS,\n# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.\n# See the License for the specific language governing permissions and\n# limitations under the License.\n\n# Due to the GCE custom metadata size limit, we split the entire script into two\n# files configure.sh and configure-helper.sh. The functionality of downloading\n# kubernetes configuration, manifests, docker images, and binary files are\n# put in configure.sh, which is uploaded via GCE custom metadata.\n\nset -o errexit\nset -o nounset\nset -o pipefail\n\n### Hardcoded constants\nDEFAULT_CNI_VERSION=\'v0.9.1\'\nDEFAULT_CNI_HASH=\'b5a59660053a5f1a33b5dd5624d9ed61864482d9dc8e5b79c9b3afc3d6f62c9830e1c30f9ccba6ee76f5fb1ff0504e58984420cc0680b26cb643f1cb07afbd1c\'\nDEFAULT_NPD_VERSION=\'v0.8.9\'\nDEFAULT_NPD_HASH_AMD64=\'4919c47447c5f3871c1dc3171bbb817a38c8c8d07a6ce55a77d43cadc098e9ad608ceeab121eec00c13c0b6a2cc3488544d61ce84cdade1823f3fd5163a952de\'\nDEFAULT_NPD_HASH_ARM64=\'8ccb42a862efdfc1f25ca9a22f3fd36f9fdff1ac618dd7d39e3b5991505dd610d432364420896ad71f42197a116f28a85dde58b129baa075ebb7312caa57f852\'\nDEFAULT_CRICTL_VERSION=\'v1.23.0\'\nDEFAULT_CRICTL_AMD64_SHA512=\'f8c40c66c8d9a85e857399506f4977564890815b02658eec591114e04bd8bc6b8ea08bcc159af0088b5eda7bf0dfd16096bf0c174819c204193fb7343ae7d9d5\'\nDEFAULT_CRICTL_ARM64_SHA512=\'261ac360b0ac3fc88c81f1cc348f84b0df0b07ca4db61b0e647c142882d129ba11d21d0de373a27ecfd984436a08a11b19cde2ad5e3412e5d03203caedd62d92\'\nDEFAULT_MOUNTER_TAR_SHA=\'7956fd42523de6b3107ddc3ce0e75233d2fcb78436ff07a1389b6eaac91fb2b1b72a08f7a219eaf96ba1ca4da8d45271002e0d60e0644e796c665f99bb356516\'\n###\n\n# This version needs to be the same as in gke/cluster/gce/gci/configure-helper.sh\nGKE_CONTAINERD_INFRA_CONTAINER="${CONTAINERD_INFRA_CONTAINER:-gke.gcr.io/pause:3.6@sha256:10008c36b4611b44db1229451675d5d7d86c7ddf4ef00f883d806a01547203f6}"\n\nRIPTIDE_FUSE_BUCKET="${RIPTIDE_FUSE_BUCKET:-gke-release}"\nRIPTIDE_SNAPSHOTTER_BUCKET="${RIPTIDE_SNAPSHOTTER_BUCKET:-gke-release}"\nRIPTIDE_FUSE_VERSION="${RIPTIDE_FUSE_VERSION:-v0.120.0}"\nRIPTIDE_SNAPSHOTTER_VERSION="${RIPTIDE_SNAPSHOTTER_VERSION:-v1.4-21}"\n\n# Standard curl flags.\nCURL_FLAGS=\'--fail --silent --show-error --retry 5 --retry-delay 3 --connect-timeout 10 --retry-connrefused\'\n\nfunction set-broken-motd {\n  cat > /etc/motd <<EOF\nBroken (or in progress) Kubernetes node setup! Check the cluster initialization status\nusing the following commands.\n\nMaster instance:\n  - sudo systemctl status kube-master-installation\n  - sudo systemctl status kube-master-configuration\n\nNode instance:\n  - sudo systemctl status kube-node-installation\n  - sudo systemctl status kube-node-configuration\nEOF\n}\n\n# A function that fetches a GCE metadata value and echoes it out.\n# Args:\n#   $1 : URL path after /computeMetadata/v1/ (without heading slash).\n#   $2 : An optional default value to echo out if the fetch fails.\n#\n# NOTE: this function is duplicated in configure-helper.sh, any changes here\n# should be duplicated there as well.\nfunction get-metadata-value {\n  local default="${2:-}"\n\n  local status\n  # shellcheck disable=SC2086\n  curl ${CURL_FLAGS} \\\n    -H \'Metadata-Flavor: Google\' \\\n    "http://metadata/computeMetadata/v1/${1}" \\\n  || status="$?"\n  status="${status:-0}"\n\n  if [[ "${status}" -eq 0 || -z "${default}" ]]; then\n    return "${status}"\n  else\n    echo "${default}"\n  fi\n}\n\n# A function to fetch kube-env from GCE metadata server\n# or using hurl on the master if available\nfunction download-kube-env {\n  (\n    umask 077\n    local kube_env_path="/tmp/kube-env.yaml"\n    if [[ "$(is-master)" == "true" && $(use-hurl) = "true" ]]; then\n      local kube_env_path="${KUBE_HOME}/kube-env.yaml"\n      download-kube-env-hurl "${kube_env_path}"\n    else\n      local meta_path="http://metadata.google.internal/computeMetadata/v1/instance/attributes/kube-env"\n      echo "Downloading kube-env via GCE metadata from ${meta_path} to ${kube_env_path}"\n      # shellcheck disable=SC2086\n      retry-forever 10 curl ${CURL_FLAGS} \\\n        -H "X-Google-Metadata-Request: True" \\\n        -o "${kube_env_path}" \\\n        "${meta_path}"\n    fi\n\n    # Convert the yaml format file into a shell-style file.\n    eval "$(python3 -c \'\'\'\nimport pipes,sys,yaml\nitems = yaml.load(sys.stdin, Loader=yaml.BaseLoader).items()\nfor k, v in items:\n    print("readonly {var}={value}".format(var=k, value=pipes.quote(str(v))))\n\'\'\' < "${kube_env_path}" > "${KUBE_HOME}/kube-env")"\n\n    # Leave kube-env if we are a master\n    if [[ "$(is-master)" != "true" ]]; then\n      rm -f "${kube_env_path}"\n    fi\n  )\n}\n\n# A function to pull kube-env from HMS using hurl\nfunction download-kube-env-hurl {\n  local -r kube_env_path="$1"\n  local -r endpoint=$(get-metadata-value "instance/attributes/gke-api-endpoint")\n  local -r kube_env_hms_path=$(get-metadata-value "instance/attributes/kube-env-path")\n\n  echo "Downloading kube-env via hurl from ${kube_env_hms_path} to ${kube_env_path}"\n  retry-forever 30 ${KUBE_HOME}/bin/hurl --hms_address $endpoint \\\n    --dst "${kube_env_path}" \\\n    "${kube_env_hms_path}"\n  chmod 600 "${kube_env_path}"\n}\n\nfunction download-kubelet-config {\n  local -r dest="$1"\n  echo "Downloading Kubelet config file, if it exists"\n  # Fetch kubelet config file from GCE metadata server.\n  (\n    umask 077\n    local -r tmp_kubelet_config="/tmp/kubelet-config.yaml"\n    # shellcheck disable=SC2086\n    retry-forever 10 curl ${CURL_FLAGS} \\\n      -H "X-Google-Metadata-Request: True" \\\n      -o "${tmp_kubelet_config}" \\\n      http://metadata.google.internal/computeMetadata/v1/instance/attributes/kubelet-config\n    # only write to the final location if curl succeeds\n    mv "${tmp_kubelet_config}" "${dest}"\n  )\n}\n\nfunction download-kube-master-certs {\n  # Fetch kube-master-certs from GCE metadata server.\n  (\n    umask 077\n    local -r tmp_kube_master_certs="/tmp/kube-master-certs.yaml"\n    # shellcheck disable=SC2086\n    retry-forever 10 curl ${CURL_FLAGS} \\\n      -H "X-Google-Metadata-Request: True" \\\n      -o "${tmp_kube_master_certs}" \\\n      http://metadata.google.internal/computeMetadata/v1/instance/attributes/kube-master-certs\n    # Convert the yaml format file into a shell-style file.\n    eval "$(python3 -c \'\'\'\nimport pipes,sys,yaml\nitems = yaml.load(sys.stdin, Loader=yaml.BaseLoader).items()\nfor k, v in items:\n    print("readonly {var}={value}".format(var=k, value=pipes.quote(str(v))))\n\'\'\' < "${tmp_kube_master_certs}" > "${KUBE_HOME}/kube-master-certs")"\n    rm -f "${tmp_kube_master_certs}"\n  )\n}\n\nfunction validate-hash {\n  local -r file="$1"\n  local -r expected="$2"\n\n  actual_sha1=$(sha1sum "${file}" | awk \'{ print $1 }\') || true\n  actual_sha512=$(sha512sum "${file}" | awk \'{ print $1 }\') || true\n  if [[ "${actual_sha1}" != "${expected}" ]] && [[ "${actual_sha512}" != "${expected}" ]]; then\n    echo "== ${file} corrupted, sha1 ${actual_sha1}/sha512 ${actual_sha512} doesn\'t match expected ${expected} =="\n    return 1\n  fi\n}\n\n# Get default service account credentials of the VM.\nGCE_METADATA_INTERNAL="http://metadata.google.internal/computeMetadata/v1/instance"\nfunction get-credentials {\n  # shellcheck disable=SC2086\n  curl ${CURL_FLAGS} \\\n    -H "Metadata-Flavor: Google" \\\n    "${GCE_METADATA_INTERNAL}/service-accounts/default/token" \\\n  | python3 -c \'import sys; import json; print(json.loads(sys.stdin.read())["access_token"])\'\n}\n\nfunction valid-storage-scope {\n  # shellcheck disable=SC2086\n  curl ${CURL_FLAGS} \\\n    -H "Metadata-Flavor: Google" \\\n    "${GCE_METADATA_INTERNAL}/service-accounts/default/scopes" \\\n  | grep -E "auth/devstorage|auth/cloud-platform"\n}\n\n# Determine if this node is a master using metadata\nfunction is-master {\n  local -r is_master_val=${KUBERNETES_MASTER:-$(get-metadata-value "instance/attributes/is-master-node")}\n  local result="false"\n  if [[ ${is_master_val:-} == "true" ]]; then\n    result="true"\n  fi\n  echo $result\n}\n\n# A function that returns "true" if hurl should be used, "false" otherwise.\nfunction use-hurl {\n  local -r enable_hms_read=${ENABLE_HMS_READ:-$(get-metadata-value "instance/attributes/enable_hms_read")}\n  local result="false"\n\n  if [[ -f "${KUBE_HOME}/bin/hurl" && "${enable_hms_read}" == "true" ]]; then\n    result="true"\n  fi\n  echo $result\n}\n\n# Retry a download until we get it. Takes a hash and a set of URLs.\n#\n# $1 is the sha512/sha1 hash of the URL. Can be "" if the sha512/sha1 hash is unknown.\n# $2+ are the URLs to download.\nfunction download-or-bust {\n  local -r hash="$1"\n  shift 1\n\n  while true; do\n    for url in "$@"; do\n      local file="${url##*/}"\n      rm -f "${file}"\n      # if the url belongs to GCS API we should use oauth2_token in the headers if the VM service account has storage scopes\n      local curl_headers=""\n\n      if [[ "$url" =~ ^https://storage.googleapis.com.* ]] ; then\n        local canUseCredentials=0\n\n        echo "Getting the scope of service account configured for VM."\n        if ! valid-storage-scope ; then\n          canUseCredentials=1\n          # this behavior is preserved for backward compatibility. We want to fail fast if SA is not available\n          # and try to download without SA if scope does not exist on SA\n          echo "No service account or service account without storage scope. Attempt to download without service account token."\n        fi\n\n        if [[ "${canUseCredentials}" == "0" ]] ; then\n          echo "Getting the service account access token configured for VM."\n          local access_token="";\n          if access_token=$(get-credentials); then\n            echo "Service account access token is received. Downloading ${url} using this token."\n          else\n            echo "Cannot get a service account token. Exiting."\n            exit 1\n          fi\n\n          curl_headers=${access_token:+Authorization: Bearer "${access_token}"}\n        fi\n      fi\n      if ! curl ${curl_headers:+-H "${curl_headers}"} -f --ipv4 -Lo "${file}" --connect-timeout 20 --retry 6 --retry-delay 10 --retry-connrefused "${url}"; then\n        echo "== Failed to download ${url}. Retrying. =="\n      elif [[ -n "${hash}" ]] && ! validate-hash "${file}" "${hash}"; then\n        echo "== Hash validation of ${url} failed. Retrying. =="\n      else\n        if [[ -n "${hash}" ]]; then\n          echo "== Downloaded ${url} (HASH = ${hash}) =="\n        else\n          echo "== Downloaded ${url} =="\n        fi\n        return\n      fi\n    done\n  done\n}\n\nfunction record-preload-info {\n  echo "$1,$2" >> "${KUBE_HOME}/preload_info"\n}\n\nfunction is-preloaded {\n  local -r key=$1\n  local -r value=$2\n  grep -qs "${key},${value}" "${KUBE_HOME}/preload_info"\n}\n\nfunction split-commas {\n  echo -e "${1//,/\'\\n\'}"\n}\n\nfunction remount-flexvolume-directory {\n  local -r flexvolume_plugin_dir=$1\n  mkdir -p "$flexvolume_plugin_dir"\n  mount --bind "$flexvolume_plugin_dir" "$flexvolume_plugin_dir"\n  mount -o remount,exec "$flexvolume_plugin_dir"\n}\n\nfunction install-gci-mounter-tools {\n  CONTAINERIZED_MOUNTER_HOME="${KUBE_HOME}/containerized_mounter"\n  local -r mounter_tar_sha="${DEFAULT_MOUNTER_TAR_SHA}"\n  if is-preloaded "mounter" "${mounter_tar_sha}"; then\n    echo "mounter is preloaded."\n    return\n  fi\n\n  echo "Downloading gci mounter tools."\n  mkdir -p "${CONTAINERIZED_MOUNTER_HOME}"\n  chmod a+x "${CONTAINERIZED_MOUNTER_HOME}"\n  mkdir -p "${CONTAINERIZED_MOUNTER_HOME}/rootfs"\n  download-or-bust "${mounter_tar_sha}" "https://storage.googleapis.com/kubernetes-release/gci-mounter/mounter.tar"\n  cp "${KUBE_HOME}/kubernetes/server/bin/mounter" "${CONTAINERIZED_MOUNTER_HOME}/mounter"\n  chmod a+x "${CONTAINERIZED_MOUNTER_HOME}/mounter"\n  mv "${KUBE_HOME}/mounter.tar" /tmp/mounter.tar\n  tar xf /tmp/mounter.tar -C "${CONTAINERIZED_MOUNTER_HOME}/rootfs"\n  rm /tmp/mounter.tar\n  mkdir -p "${CONTAINERIZED_MOUNTER_HOME}/rootfs/var/lib/kubelet"\n\n  record-preload-info "mounter" "${mounter_tar_sha}"\n}\n\n# Install node problem detector binary.\nfunction install-node-problem-detector {\n  if [[ -n "${NODE_PROBLEM_DETECTOR_VERSION:-}" ]]; then\n      local -r npd_version="${NODE_PROBLEM_DETECTOR_VERSION}"\n      local -r npd_hash="${NODE_PROBLEM_DETECTOR_TAR_HASH}"\n  else\n      local -r npd_version="${DEFAULT_NPD_VERSION}"\n      case "${HOST_PLATFORM}/${HOST_ARCH}" in\n        linux/amd64)\n          local -r npd_hash="${DEFAULT_NPD_HASH_AMD64}"\n          ;;\n        linux/arm64)\n          local -r npd_hash="${DEFAULT_NPD_HASH_ARM64}"\n          ;;\n        # no other architectures are supported currently.\n        # Assumption is that this script only runs on linux,\n        # see cluster/gce/windows/k8s-node-setup.psm1 for windows\n        # https://github.com/kubernetes/node-problem-detector/releases/\n        *)\n          echo "Unrecognized version and platform/arch combination:"\n          echo "$DEFAULT_NPD_VERSION $HOST_PLATFORM/$HOST_ARCH"\n          echo "Set NODE_PROBLEM_DETECTOR_VERSION and NODE_PROBLEM_DETECTOR_TAR_HASH to overwrite"\n          exit 1\n          ;;\n      esac\n  fi\n  local -r npd_tar="node-problem-detector-${npd_version}-${HOST_PLATFORM}_${HOST_ARCH}.tar.gz"\n\n  if is-preloaded "${npd_tar}" "${npd_hash}"; then\n    echo "${npd_tar} is preloaded."\n    return\n  fi\n\n  echo "Downloading ${npd_tar}."\n  local -r npd_release_path="${NODE_PROBLEM_DETECTOR_RELEASE_PATH:-https://storage.googleapis.com/kubernetes-release}"\n  download-or-bust "${npd_hash}" "${npd_release_path}/node-problem-detector/${npd_tar}"\n  local -r npd_dir="${KUBE_HOME}/node-problem-detector"\n  mkdir -p "${npd_dir}"\n  tar xzf "${KUBE_HOME}/${npd_tar}" -C "${npd_dir}" --overwrite\n  mv "${npd_dir}/bin"/* "${KUBE_BIN}"\n  chmod a+x "${KUBE_BIN}/node-problem-detector"\n  rmdir "${npd_dir}/bin"\n  rm -f "${KUBE_HOME}/${npd_tar}"\n\n  record-preload-info "${npd_tar}" "${npd_hash}"\n}\n\nfunction install-cni-binaries {\n  local -r cni_version=${CNI_VERSION:-$DEFAULT_CNI_VERSION}\n  if [[ -n "${CNI_VERSION:-}" ]]; then\n      local -r cni_hash="${CNI_HASH:-}"\n  else\n      local -r cni_hash="${DEFAULT_CNI_HASH}"\n  fi\n\n  local -r cni_tar="${CNI_TAR_PREFIX}${cni_version}.tgz"\n  local -r cni_url="${CNI_STORAGE_URL_BASE}/${cni_version}/${cni_tar}"\n\n  if is-preloaded "${cni_tar}" "${cni_hash}"; then\n    echo "${cni_tar} is preloaded."\n    return\n  fi\n\n  echo "Downloading cni binaries"\n  download-or-bust "${cni_hash}" "${cni_url}"\n  local -r cni_dir="${KUBE_HOME}/cni"\n  mkdir -p "${cni_dir}/bin"\n  tar xzf "${KUBE_HOME}/${cni_tar}" -C "${cni_dir}/bin" --overwrite\n  mv "${cni_dir}/bin"/* "${KUBE_BIN}"\n  rmdir "${cni_dir}/bin"\n  rm -f "${KUBE_HOME}/${cni_tar}"\n\n  record-preload-info "${cni_tar}" "${cni_hash}"\n}\n\n# Install crictl binary.\n# Assumptions: HOST_PLATFORM and HOST_ARCH are specified by calling detect_host_info.\nfunction install-crictl {\n  if [[ -n "${CRICTL_VERSION:-}" ]]; then\n    local -r crictl_version="${CRICTL_VERSION}"\n    local -r crictl_hash="${CRICTL_TAR_HASH}"\n  else\n    local -r crictl_version="${DEFAULT_CRICTL_VERSION}"\n    case "${HOST_PLATFORM}/${HOST_ARCH}" in\n      linux/amd64)\n        local -r crictl_hash="${DEFAULT_CRICTL_AMD64_SHA512}"\n        ;;\n      linux/arm64)\n        local -r crictl_hash="${DEFAULT_CRICTL_ARM64_SHA512}"\n        ;;\n      *)\n        echo "Unrecognized version and platform/arch combination:"\n        echo "$DEFAULT_CRICTL_VERSION $HOST_PLATFORM/$HOST_ARCH"\n        echo "Set CRICTL_VERSION and CRICTL_TAR_HASH to overwrite"\n        exit 1\n    esac\n  fi\n  local -r crictl="crictl-${crictl_version}-${HOST_PLATFORM}-${HOST_ARCH}.tar.gz"\n\n  # Create crictl config file.\n  cat > /etc/crictl.yaml <<EOF\nruntime-endpoint: ${CONTAINER_RUNTIME_ENDPOINT:-unix:///var/run/dockershim.sock}\nEOF\n\n  if is-preloaded "${crictl}" "${crictl_hash}"; then\n    echo "crictl is preloaded"\n    return\n  fi\n\n  echo "Downloading crictl"\n  local -r crictl_path="https://storage.googleapis.com/k8s-artifacts-cri-tools/release/${crictl_version}"\n  download-or-bust "${crictl_hash}" "${crictl_path}/${crictl}"\n  tar xf "${crictl}"\n  mv crictl "${KUBE_BIN}/crictl"\n  rm -f "${crictl}"\n\n  record-preload-info "${crictl}" "${crictl_hash}"\n}\n\nfunction preload-pause-image {\n  if is-preloaded "pause" "${GKE_CONTAINERD_INFRA_CONTAINER}"; then\n    echo "pause image is preloaded"\n    return\n  fi\n\n  # preloading pause image. It will be used in preloader and will be\n  # useful for staging builds where access_token is needed to pull the image\n  local access_token="";\n\n  if access_token=$(get-credentials); then\n    "${KUBE_BIN}/crictl" pull --creds "oauth2accesstoken:${access_token}" ${GKE_CONTAINERD_INFRA_CONTAINER}\n  else\n    echo "No access token. Pulling without it."\n    "${KUBE_BIN}/crictl" pull ${GKE_CONTAINERD_INFRA_CONTAINER}\n  fi\n  record-preload-info "pause" "${GKE_CONTAINERD_INFRA_CONTAINER}"\n}\n\nfunction install-exec-auth-plugin {\n  if [[ ! "${EXEC_AUTH_PLUGIN_URL:-}" ]]; then\n      return\n  fi\n  local -r plugin_url="${EXEC_AUTH_PLUGIN_URL}"\n  local -r plugin_hash="${EXEC_AUTH_PLUGIN_HASH}"\n\n  if is-preloaded "gke-exec-auth-plugin" "${plugin_hash}"; then\n    echo "gke-exec-auth-plugin is preloaded"\n    return\n  fi\n\n  echo "Downloading gke-exec-auth-plugin binary"\n  download-or-bust "${plugin_hash}" "${plugin_url}"\n  mv "${KUBE_HOME}/gke-exec-auth-plugin" "${KUBE_BIN}/gke-exec-auth-plugin"\n  chmod a+x "${KUBE_BIN}/gke-exec-auth-plugin"\n\n  if [[ ! "${EXEC_AUTH_PLUGIN_LICENSE_URL:-}" ]]; then\n      return\n  fi\n  local -r license_url="${EXEC_AUTH_PLUGIN_LICENSE_URL}"\n  echo "Downloading gke-exec-auth-plugin license"\n  download-or-bust "" "${license_url}"\n  mv "${KUBE_HOME}/LICENSE" "${KUBE_BIN}/gke-exec-auth-plugin-license"\n\n  record-preload-info "gke-exec-auth-plugin" "${plugin_hash}"\n}\n\nfunction install-kube-manifests {\n  # Put kube-system pods manifests in ${KUBE_HOME}/kube-manifests/.\n  local dst_dir="${KUBE_HOME}/kube-manifests"\n  mkdir -p "${dst_dir}"\n  local manifests_tar_urls\n  while IFS= read -r url; do\n    manifests_tar_urls+=("$url")\n  done < <(split-commas "${KUBE_MANIFESTS_TAR_URL}")\n  local -r manifests_tar="${manifests_tar_urls[0]##*/}"\n  if [ -n "${KUBE_MANIFESTS_TAR_HASH:-}" ]; then\n    local -r manifests_tar_hash="${KUBE_MANIFESTS_TAR_HASH}"\n  else\n    echo "Downloading k8s manifests hash (not found in env)"\n    download-or-bust "" "${manifests_tar_urls[@]/.tar.gz/.tar.gz.sha512}"\n    local -r manifests_tar_hash=$(cat "${manifests_tar}.sha512")\n  fi\n\n  if is-preloaded "${manifests_tar}" "${manifests_tar_hash}"; then\n    echo "${manifests_tar} is preloaded."\n    return\n  fi\n\n  echo "Downloading k8s manifests tar"\n  download-or-bust "${manifests_tar_hash}" "${manifests_tar_urls[@]}"\n  tar xzf "${KUBE_HOME}/${manifests_tar}" -C "${dst_dir}" --overwrite\n  local -r kube_addon_registry="${KUBE_ADDON_REGISTRY:-k8s.gcr.io}"\n  if [[ "${kube_addon_registry}" != "k8s.gcr.io" ]]; then\n    find "${dst_dir}" \\(-name \'*.yaml\' -or -name \'*.yaml.in\'\\) -print0 | \\\n      xargs -0 sed -ri "s@(image:\\s.*)k8s.gcr.io@\\1${kube_addon_registry}@"\n    find "${dst_dir}" \\(-name \'*.manifest\' -or -name \'*.json\'\\) -print0 | \\\n      xargs -0 sed -ri "s@(image\\":\\s+\\")k8s.gcr.io@\\1${kube_addon_registry}@"\n  fi\n  cp "${dst_dir}/kubernetes/gci-trusty/gci-configure-helper.sh" "${KUBE_BIN}/configure-helper.sh"\n  cp "${dst_dir}/kubernetes/gci-trusty/configure-kubeapiserver.sh" "${KUBE_BIN}/configure-kubeapiserver.sh"\n  if [[ -e "${dst_dir}/kubernetes/gci-trusty/gke-internal-configure.sh" ]]; then\n    cp "${dst_dir}/kubernetes/gci-trusty/gke-internal-configure.sh" "${KUBE_BIN}/"\n  fi\n  if [[ -e "${dst_dir}/kubernetes/gci-trusty/gke-internal-configure-helper.sh" ]]; then\n    cp "${dst_dir}/kubernetes/gci-trusty/gke-internal-configure-helper.sh" "${KUBE_BIN}/"\n  fi\n  if [[ -e "${dst_dir}/kubernetes/gci-trusty/node-registration-checker.sh" ]]; then\n    cp "${dst_dir}/kubernetes/gci-trusty/node-registration-checker.sh" "${KUBE_BIN}/"\n  fi\n  cp "${dst_dir}/kubernetes/gci-trusty/health-monitor.sh" "${KUBE_BIN}/health-monitor.sh"\n  cp "${dst_dir}/kubernetes/gci-trusty/networkd-monitor.sh" "${KUBE_BIN}/networkd-monitor.sh"\n\n  rm -f "${KUBE_HOME}/${manifests_tar}"\n  rm -f "${KUBE_HOME}/${manifests_tar}.sha512"\n\n  record-preload-info "${manifests_tar}" "${manifests_tar_hash}"\n}\n\n# Installs hurl to ${KUBE_HOME}/bin/hurl if not already installed.\nfunction install-hurl {\n  cd "${KUBE_HOME}"\n  if [[ -f "${KUBE_HOME}/bin/hurl" ]]; then\n    echo "install-hurl: hurl already installed"\n    return\n  fi\n\n  local -r hurl_gcs_att="instance/attributes/hurl-gcs-url"\n  local -r hurl_gcs_url=${HURL_GCS_URL:-$(get-metadata-value "${hurl_gcs_att}")}\n\n  if [[ -z "${hurl_gcs_url}" ]]; then\n    # URL not present in GCE Instance Metadata\n    echo "install-hurl: Unable to find GCE metadata ${hurl_gcs_att}"\n    return\n  fi\n\n  # Download hurl binary from a GCS bucket.\n  local -r hurl_bin="hurl"\n  echo "install-hurl: Installing hurl from ${hurl_gcs_url} ... "\n  download-or-bust "" "${hurl_gcs_url}"\n  if [[ -f "${KUBE_HOME}/${hurl_bin}" ]]; then\n    chmod a+x ${KUBE_HOME}/${hurl_bin}\n    mv "${KUBE_HOME}/${hurl_bin}" "${KUBE_BIN}/${hurl_bin}"\n    echo "install-hurl: hurl installed to ${KUBE_BIN}/${hurl_bin}"\n    return\n  fi\n}\n\n# Installs inplace to ${KUBE_HOME}/bin/inplace if not already installed.\nfunction install-inplace {\n  cd "${KUBE_HOME}"\n  if [[ -f "${KUBE_HOME}/bin/inplace" ]]; then\n    echo "install-inplace: inplace already installed"\n    return\n  fi\n  local -r inplace_gcs_att="instance/attributes/inplace-gcs-url"\n  local -r inplace_gcs_url=${INPLACE_GCS_URL:-$(get-metadata-value "${inplace_gcs_att}")}\n  if [[ -z "${inplace_gcs_url}" ]]; then\n    # URL not present in GCE Instance Metadata\n    echo "install-inplace: Unable to find GCE metadata ${inplace_gcs_att}"\n    return\n  fi\n  echo "install-inplace: Installing inplace from ${inplace_gcs_url} ..."\n  download-or-bust "" "${inplace_gcs_url}"\n  local -r inplace_bin="inplace"\n  if [[ -f "${KUBE_HOME}/${inplace_bin}" ]]; then\n    mv "${KUBE_HOME}/${inplace_bin}" "${KUBE_BIN}/${inplace_bin}"\n    if [[ ! -d "${KUBE_HOME}/${inplace_bin}" ]]; then\n      mkdir -p "${KUBE_HOME}/${inplace_bin}"\n    fi\n    cat > "${KUBE_HOME}/${inplace_bin}/inplace.hash" <<EOF\n${inplace_gcs_url}\nEOF\n    echo "install-inplace: inplace installed to ${KUBE_BIN}/${inplace_bin}"\n    return\n  fi\n}\n\n# A function to download in-place component manifests if in-place agent is\n# present.\nfunction inplace-run-once {\n  if [[ -f "${KUBE_HOME}/bin/inplace" ]]; then\n    echo "inplace-run-once: using inplace to download inplace component manefists"\n    local dst_dir="${KUBE_HOME}/kube-manifests/kubernetes/gci-trusty"\n    mkdir -p "${dst_dir}/in-place"\n    mkdir -p "${dst_dir}/gce-extras/in-place"\n    ${KUBE_HOME}/bin/inplace --mode=run-once --in_place_addon_path="${dst_dir}/gce-extras/in-place" --master_pod_path="${dst_dir}/in-place"\n  fi\n}\n\nfunction install-auger {\n  echo "Downloading auger binary"\n  if [[ -f "${KUBE_HOME}/bin/auger" ]]; then\n    echo "auger is already installed"\n    return\n  fi\n  AUGER_STORE_PATH="${AUGER_STORE_PATH:-https://storage.googleapis.com/gke-release-staging/auger}"\n  AUGER_VERSION="${AUGER_VERSION:-v1.0.0-gke.1}"\n  download-or-bust "" "${AUGER_STORE_PATH}/${AUGER_VERSION}/auger.sha1"\n  sha1="$(cat auger.sha1)"\n  readonly sha1 # Declare readonly separately to avoid masking error values.\n  rm -f "auger.sha1"\n  download-or-bust "${sha1}" "${AUGER_STORE_PATH}/${AUGER_VERSION}/auger"\n  mv "${KUBE_HOME}/auger" "${KUBE_HOME}/bin/auger"\n  chmod a+x "${KUBE_HOME}/bin/auger"\n  record-preload-info "auger" "${sha1}"\n}\n\n# Extract etcdctl binary from etcd image.\nfunction install-etcdctl {\n  echo "Installing etcdctl binary"\n  if [[ -f "${KUBE_HOME}/bin/etcdctl" ]]; then\n    echo "etcdctl is already installed"\n    return\n  fi\n  local -r etcd_image="gcr.io/gke-master-images/etcd:${ETCDCTL_VERSION}"\n  container_id="$(docker create "${etcd_image}" sh)"\n  readonly containerId\n  docker cp "${container_id}:usr/local/bin/etcdctl" "${KUBE_HOME}/bin/etcdctl"\n  chmod a+x "${KUBE_HOME}/bin/etcdctl"\n  docker rm "${container_id}"\n  docker rmi "${etcd_image}"\n}\n\nfunction install-gcfsd {\n  echo "Downloading Riptide FUSE client"\n  if is-preloaded "gcfsd" "${RIPTIDE_FUSE_VERSION}"; then\n    echo "gcfsd is preloaded."\n    return\n  fi\n\n  if [[ "${HOST_ARCH}" == "arm64" ]]; then\n    RIPTIDE_FUSE_STORE_PATH="https://storage.googleapis.com/${RIPTIDE_FUSE_BUCKET}/gcfsd/${RIPTIDE_FUSE_VERSION}/arm64"\n  else\n    RIPTIDE_FUSE_STORE_PATH="https://storage.googleapis.com/${RIPTIDE_FUSE_BUCKET}/gcfsd/${RIPTIDE_FUSE_VERSION}"\n  fi\n\n  if [[ "${RIPTIDE_FUSE_VERSION}" > v0.19.0 ]] && [[ "${RIPTIDE_FUSE_VERSION}" != v0.4.0 ]] ; then\n    download-or-bust "" "${RIPTIDE_FUSE_STORE_PATH}/gcfsd.tar.gz"\n  fi\n  download-or-bust "" "${RIPTIDE_FUSE_STORE_PATH}/gcfsd"\n  mv "${KUBE_HOME}/gcfsd" "${KUBE_HOME}/bin/gcfsd"\n  chmod a+x "${KUBE_HOME}/bin/gcfsd"\n  record-preload-info "gcfsd" "${RIPTIDE_FUSE_VERSION}"\n}\n\nfunction install-riptide-snapshotter {\n  echo "Downloading Riptide snapshotter"\n  if is-preloaded "containerd-gcfs-grpc" "${RIPTIDE_SNAPSHOTTER_VERSION}"; then\n    echo "containerd-gcfs-grpc is preloaded."\n    return\n  fi\n  RIPTIDE_SNAPSHOTTER_STORE_PATH="https://storage.googleapis.com/${RIPTIDE_SNAPSHOTTER_BUCKET}/gcfs-snapshotter/${RIPTIDE_SNAPSHOTTER_VERSION}"\n  if [[ "${RIPTIDE_SNAPSHOTTER_VERSION}" > v1.4-2 ]]; then\n    download-or-bust "" "${RIPTIDE_SNAPSHOTTER_STORE_PATH}/containerd-gcfs-grpc.tar.gz"\n  fi\n\n  if [[ "${HOST_ARCH}" == "arm64" ]]; then\n    RIPTIDE_SNAPSHOTTER_BINARY="containerd-gcfs-grpc-arm64"\n  else\n    RIPTIDE_SNAPSHOTTER_BINARY="containerd-gcfs-grpc"\n  fi\n\n  download-or-bust "" "${RIPTIDE_SNAPSHOTTER_STORE_PATH}/${RIPTIDE_SNAPSHOTTER_BINARY}"\n  mv "${KUBE_HOME}/${RIPTIDE_SNAPSHOTTER_BINARY}" "${KUBE_HOME}/bin/containerd-gcfs-grpc"\n  chmod a+x "${KUBE_HOME}/bin/containerd-gcfs-grpc"\n  record-preload-info "containerd-gcfs-grpc" "${RIPTIDE_SNAPSHOTTER_VERSION}"\n}\n\n# Install Riptide FUSE client and Riptide snapshotter\nfunction install-riptide {\n  install-gcfsd\n  install-riptide-snapshotter\n}\n\nfunction configure-cgroup-mode {\n  if which cgroup_helper > /dev/null 2>&1; then\n    if [[ "${CGROUP_MODE:-}" == "v1" ]] && cgroup_helper show | grep -q \'unified\'; then\n      cgroup_helper set hybrid\n      echo "set cgroup config to hybrid, now rebooting..."\n      reboot\n    elif [[ "${CGROUP_MODE:-}" == "v2" ]] && cgroup_helper show | grep -q \'hybrid\'; then\n      cgroup_helper set unified\n      echo "set cgroup config to unified, now rebooting..."\n      reboot\n    fi\n  fi\n}\n\n# A helper function for loading a docker image. It keeps trying up to 5 times.\n#\n# $1: Full path of the docker image\nfunction try-load-docker-image {\n  local -r img=$1\n  echo "Try to load docker image file ${img}"\n  # Temporarily turn off errexit, because we don\'t want to exit on first failure.\n  set +e\n  local -r max_attempts=5\n  local -i attempt_num=1\n\n  if [[ "${CONTAINER_RUNTIME_NAME:-}" == "docker" ]]; then\n    load_image_command=${LOAD_IMAGE_COMMAND:-docker load -i}\n  elif [[ "${CONTAINER_RUNTIME_NAME:-}" == "containerd" || "${CONTAINERD_TEST:-}"  == "containerd" ]]; then\n    load_image_command=${LOAD_IMAGE_COMMAND:-ctr -n=k8s.io images import}\n  else\n    load_image_command="${LOAD_IMAGE_COMMAND:-}"\n  fi\n\n  # Deliberately word split load_image_command\n  # shellcheck disable=SC2086\n  until timeout 30 ${load_image_command} "${img}"; do\n    if [[ "${attempt_num}" == "${max_attempts}" ]]; then\n      echo "Fail to load docker image file ${img} using ${load_image_command} after ${max_attempts} retries. Exit!!"\n      exit 1\n    else\n      attempt_num=$((attempt_num+1))\n      sleep 5\n    fi\n  done\n  # Re-enable errexit.\n  set -e\n}\n\n# Loads kube-system docker images. It is better to do it before starting kubelet,\n# as kubelet will restart docker daemon, which may interfere with loading images.\nfunction load-docker-images {\n  echo "Start loading kube-system docker images"\n  local -r img_dir="${KUBE_HOME}/kube-docker-files"\n  if [[ "${KUBERNETES_MASTER:-}" == "true" ]]; then\n    try-load-docker-image "${img_dir}/kube-apiserver.tar"\n    try-load-docker-image "${img_dir}/kube-controller-manager.tar"\n    try-load-docker-image "${img_dir}/kube-scheduler.tar"\n  else\n    try-load-docker-image "${img_dir}/kube-proxy.tar"\n  fi\n}\n\n# If we are on ubuntu we can try to install docker\nfunction install-docker {\n  # bailout if we are not on ubuntu\n  if ! command -v apt-get >/dev/null 2>&1; then\n    echo "Unable to automatically install docker. Bailing out..."\n    return\n  fi\n  # Install Docker deps, some of these are already installed in the image but\n  # that\'s fine since they won\'t re-install and we can reuse the code below\n  # for another image someday.\n  apt-get update\n  apt-get install -y --no-install-recommends \\\n    apt-transport-https \\\n    ca-certificates \\\n    socat \\\n    curl \\\n    gnupg2 \\\n    software-properties-common \\\n    lsb-release\n\n  release=$(lsb_release -cs)\n\n  # Add the Docker apt-repository\n  # shellcheck disable=SC2086\n  curl ${CURL_FLAGS} \\\n    --location \\\n    "https://download.docker.com/${HOST_PLATFORM}/$(. /etc/os-release; echo "$ID")/gpg" \\\n  | apt-key add -\n  add-apt-repository \\\n    "deb [arch=${HOST_ARCH}] https://download.docker.com/${HOST_PLATFORM}/$(. /etc/os-release; echo "$ID") \\\n    $release stable"\n\n  # Install Docker\n  apt-get update && \\\n    apt-get install -y --no-install-recommends "${GCI_DOCKER_VERSION:-"docker-ce=5:19.03.*"}"\n  rm -rf /var/lib/apt/lists/*\n}\n\n# If we are on ubuntu we can try to install containerd\nfunction install-containerd-ubuntu {\n  # bailout if we are not on ubuntu\n  if [[ -z "$(command -v lsb_release)" || $(lsb_release -si) != "Ubuntu" ]]; then\n    echo "Unable to automatically install containerd in non-ubuntu image. Bailing out..."\n    exit 2\n  fi\n\n  # Install dependencies, some of these are already installed in the image but\n  # that\'s fine since they won\'t re-install and we can reuse the code below\n  # for another image someday.\n  apt-get update\n  apt-get install -y --no-install-recommends \\\n    apt-transport-https \\\n    ca-certificates \\\n    socat \\\n    curl \\\n    gnupg2 \\\n    software-properties-common \\\n    lsb-release\n\n  release=$(lsb_release -cs)\n\n  # Add the Docker apt-repository (as we install containerd from there)\n  # shellcheck disable=SC2086\n  curl ${CURL_FLAGS} \\\n    --location \\\n    "https://download.docker.com/${HOST_PLATFORM}/$(. /etc/os-release; echo "$ID")/gpg" \\\n  | apt-key add -\n  add-apt-repository \\\n    "deb [arch=${HOST_ARCH}] https://download.docker.com/${HOST_PLATFORM}/$(. /etc/os-release; echo "$ID") \\\n    $release stable"\n\n  # Install containerd from Docker repo\n  apt-get update && \\\n    apt-get install -y --no-install-recommends containerd\n  rm -rf /var/lib/apt/lists/*\n\n  # Override to latest versions of containerd and runc\n  systemctl stop containerd\n  if [[ -n "${UBUNTU_INSTALL_CONTAINERD_VERSION:-}" ]]; then\n    # TODO(https://github.com/containerd/containerd/issues/2901): Remove this check once containerd has arm64 release.\n    if [[ $(dpkg --print-architecture) != "amd64" ]]; then\n      echo "Unable to automatically install containerd in non-amd64 image. Bailing out..."\n      exit 2\n    fi\n    # containerd versions have slightly different url(s), so try both\n    # shellcheck disable=SC2086\n    ( curl ${CURL_FLAGS} \\\n        --location \\\n        "https://github.com/containerd/containerd/releases/download/${UBUNTU_INSTALL_CONTAINERD_VERSION}/containerd-${UBUNTU_INSTALL_CONTAINERD_VERSION:1}-${HOST_PLATFORM}-${HOST_ARCH}.tar.gz" \\\n      || curl ${CURL_FLAGS} \\\n        --location \\\n        "https://github.com/containerd/containerd/releases/download/${UBUNTU_INSTALL_CONTAINERD_VERSION}/containerd-${UBUNTU_INSTALL_CONTAINERD_VERSION:1}.${HOST_PLATFORM}-${HOST_ARCH}.tar.gz" ) \\\n    | tar --overwrite -xzv -C /usr/\n  fi\n  if [[ -n "${UBUNTU_INSTALL_RUNC_VERSION:-}" ]]; then\n    # TODO: Remove this check once runc has arm64 release.\n    if [[ $(dpkg --print-architecture) != "amd64" ]]; then\n      echo "Unable to automatically install runc in non-amd64. Bailing out..."\n      exit 2\n    fi\n    # shellcheck disable=SC2086\n    curl ${CURL_FLAGS} \\\n      --location \\\n      "https://github.com/opencontainers/runc/releases/download/${UBUNTU_INSTALL_RUNC_VERSION}/runc.${HOST_ARCH}" --output /usr/sbin/runc \\\n    && chmod 755 /usr/sbin/runc\n  fi\n  sudo systemctl start containerd\n}\n\nfunction ensure-container-runtime {\n  container_runtime="${CONTAINER_RUNTIME:-docker}"\n  if [[ "${container_runtime}" == "docker" ]]; then\n    if ! command -v docker >/dev/null 2>&1; then\n      install-docker\n      if ! command -v docker >/dev/null 2>&1; then\n        echo "ERROR docker not found. Aborting."\n        exit 2\n      fi\n    fi\n    docker version\n  elif [[ "${container_runtime}" == "containerd" ]]; then\n    # Install containerd/runc if requested\n    if [[ -n "${UBUNTU_INSTALL_CONTAINERD_VERSION:-}" || -n "${UBUNTU_INSTALL_RUNC_VERSION:-}" ]]; then\n      install-containerd-ubuntu\n    fi\n    # Verify presence and print versions of ctr, containerd, runc\n    if ! command -v ctr >/dev/null 2>&1; then\n      echo "ERROR ctr not found. Aborting."\n      exit 2\n    fi\n    ctr --version\n\n    if ! command -v containerd >/dev/null 2>&1; then\n      echo "ERROR containerd not found. Aborting."\n      exit 2\n    fi\n    containerd --version\n\n    if ! command -v runc >/dev/null 2>&1; then\n      echo "ERROR runc not found. Aborting."\n      exit 2\n    fi\n    runc --version\n  fi\n}\n\n# Downloads kubernetes binaries and kube-system manifest tarball, unpacks them,\n# and places them into suitable directories. Files are placed in /home/kubernetes.\nfunction install-kube-binary-config {\n  cd "${KUBE_HOME}"\n  local server_binary_tar_urls\n  while IFS= read -r url; do\n    server_binary_tar_urls+=("$url")\n  done < <(split-commas "${SERVER_BINARY_TAR_URL}")\n  local -r server_binary_tar="${server_binary_tar_urls[0]##*/}"\n  if [[ -n "${SERVER_BINARY_TAR_HASH:-}" ]]; then\n    local -r server_binary_tar_hash="${SERVER_BINARY_TAR_HASH}"\n  else\n    echo "Downloading binary release sha512 (not found in env)"\n    download-or-bust "" "${server_binary_tar_urls[@]/.tar.gz/.tar.gz.sha512}"\n    local -r server_binary_tar_hash=$(cat "${server_binary_tar}.sha512")\n  fi\n\n  if is-preloaded "${server_binary_tar}" "${server_binary_tar_hash}"; then\n    echo "${server_binary_tar} is preloaded."\n  else\n    echo "Downloading binary release tar"\n    download-or-bust "${server_binary_tar_hash}" "${server_binary_tar_urls[@]}"\n    tar xzf "${KUBE_HOME}/${server_binary_tar}" -C "${KUBE_HOME}" --overwrite\n    # Copy docker_tag and image files to ${KUBE_HOME}/kube-docker-files.\n    local -r src_dir="${KUBE_HOME}/kubernetes/server/bin"\n    local dst_dir="${KUBE_HOME}/kube-docker-files"\n    mkdir -p "${dst_dir}"\n    cp "${src_dir}/"*.docker_tag "${dst_dir}"\n    if [[ "${KUBERNETES_MASTER:-}" == "false" ]]; then\n      cp "${src_dir}/kube-proxy.tar" "${dst_dir}"\n    else\n      cp "${src_dir}/kube-apiserver.tar" "${dst_dir}"\n      cp "${src_dir}/kube-controller-manager.tar" "${dst_dir}"\n      cp "${src_dir}/kube-scheduler.tar" "${dst_dir}"\n      cp -r "${KUBE_HOME}/kubernetes/addons" "${dst_dir}"\n    fi\n    load-docker-images\n    mv "${src_dir}/kubelet" "${KUBE_BIN}"\n    mv "${src_dir}/kubectl" "${KUBE_BIN}"\n\n    # Some older images have LICENSES baked-in as a file. Presumably they will\n    # have the directory baked-in eventually.\n    rm -rf "${KUBE_HOME}"/LICENSES\n    mv "${KUBE_HOME}/kubernetes/LICENSES" "${KUBE_HOME}"\n    mv "${KUBE_HOME}/kubernetes/kubernetes-src.tar.gz" "${KUBE_HOME}"\n\n    record-preload-info "${server_binary_tar}" "${server_binary_tar_hash}"\n  fi\n\n  if [[ "${NETWORK_PROVIDER:-}" == "kubenet" ]] || \\\n     [[ "${NETWORK_PROVIDER:-}" == "cni" ]]; then\n    install-cni-binaries\n  fi\n\n  # Put kube-system pods manifests in ${KUBE_HOME}/kube-manifests/.\n  install-kube-manifests\n  chmod -R 755 "${KUBE_BIN}"\n\n  # Install gci mounter related artifacts to allow mounting storage volumes in GCI\n  install-gci-mounter-tools\n\n  # Remount the Flexvolume directory with the "exec" option, if needed.\n  if [[ "${REMOUNT_VOLUME_PLUGIN_DIR:-}" == "true" && -n "${VOLUME_PLUGIN_DIR:-}" ]]; then\n    remount-flexvolume-directory "${VOLUME_PLUGIN_DIR}"\n  fi\n\n  # Install crictl on each node.\n  install-crictl\n\n  # Preload pause image\n  preload-pause-image\n\n  # Copy health check binaries to a tmpfs mount to reduce block IO usage.\n  setup-shm-healthcheck-binaries\n\n  # TODO(awly): include the binary and license in the OS image.\n  install-exec-auth-plugin\n\n  # Source GKE specific scripts.\n  #\n  # This must be done after install-kube-manifests where the\n  # gke-internal-configure.sh is downloaded.\n  if [[ -e "${KUBE_HOME}/bin/gke-internal-configure.sh" ]]; then\n    echo "Running GKE internal configuration script gke-internal-configure.sh"\n    . "${KUBE_HOME}/bin/gke-internal-configure.sh"\n  fi\n\n  if [[ "${KUBERNETES_MASTER:-}" == "false" ]] && \\\n     [[ "${ENABLE_NODE_PROBLEM_DETECTOR:-}" == "standalone" ]]; then\n    install-node-problem-detector\n    if [[ -e "${KUBE_HOME}/bin/gke-internal-configure.sh" ]]; then\n      install-npd-custom-plugins\n    fi\n  fi\n\n  # Clean up.\n  rm -rf "${KUBE_HOME}/kubernetes"\n  rm -f "${KUBE_HOME}/${server_binary_tar}"\n  rm -f "${KUBE_HOME}/${server_binary_tar}.sha512"\n}\n\nfunction setup-shm-healthcheck-binaries() {\n  if [[ "${KUBERNETES_MASTER:-}" == "true" ]]; then\n    return\n  fi\n  if [[ "${ENABLE_SHM_HEALTHCHECK_BINARIES:-}" != "true" ]];then\n    return\n  fi\n\n  local -r shm_dir="${HEALTHCHECK_SHM_DIR:-/dev/kube_shm}"\n  local -r shm_bin_dir="${shm_dir}/bin"\n\n  mkdir -p "$shm_dir"\n  mount -t tmpfs -o exec none "$shm_dir"\n  mkdir "${shm_bin_dir}"\n\n  cp -f "${KUBE_BIN}/crictl" "${shm_bin_dir}/crictl"\n  cp -f "$(which curl)" "${shm_bin_dir}/curl"\n}\n\nfunction install-extra-node-requirements() {\n  if [[ "${KUBERNETES_MASTER:-}" != "false" ]]; then\n    return\n  fi\n  if [[ -e "${KUBE_HOME}/bin/gke-internal-configure.sh" ]]; then\n    # M4A is not relevant on ARM\n    if [[ "${HOST_ARCH}" == "amd64" ]]; then\n      install-m4a-apparmor-profile\n    fi\n  fi\n}\n\n# This function detects the platform/arch of the machine where the script runs,\n# and sets the HOST_PLATFORM and HOST_ARCH environment variables accordingly.\n# Callers can specify HOST_PLATFORM_OVERRIDE and HOST_ARCH_OVERRIDE to skip the detection.\n# This function is adapted from the detect_client_info function in cluster/get-kube-binaries.sh\n# and kube::util::host_os, kube::util::host_arch functions in hack/lib/util.sh\n# This function should be synced with detect_host_info in ./configure-helper.sh\nfunction detect_host_info() {\n  HOST_PLATFORM=${HOST_PLATFORM_OVERRIDE:-"$(uname -s)"}\n  case "${HOST_PLATFORM}" in\n    Linux|linux)\n      HOST_PLATFORM="linux"\n      ;;\n    *)\n      echo "Unknown, unsupported platform: ${HOST_PLATFORM}." >&2\n      echo "Supported platform(s): linux." >&2\n      echo "Bailing out." >&2\n      exit 2\n  esac\n\n  HOST_ARCH=${HOST_ARCH_OVERRIDE:-"$(uname -m)"}\n  case "${HOST_ARCH}" in\n    x86_64*|i?86_64*|amd64*)\n      HOST_ARCH="amd64"\n      ;;\n    aHOST_arch64*|aarch64*|arm64*)\n      HOST_ARCH="arm64"\n      ;;\n    *)\n      echo "Unknown, unsupported architecture (${HOST_ARCH})." >&2\n      echo "Supported architecture(s): amd64 and arm64." >&2\n      echo "Bailing out." >&2\n      exit 2\n      ;;\n  esac\n}\n\n# Retries a command forever with a delay between retries.\n# Args:\n#  $1    : delay between retries, in seconds.\n#  $2... : the command to run.\nfunction retry-forever {\n  local -r delay="$1"\n  shift 1\n\n  until "$@"; do\n    echo "== $* failed, retrying after ${delay}s"\n    sleep "${delay}"\n  done\n}\n\n# Initializes variables used by the log-* functions.\n#\n# get-metadata-value must be defined before calling this function.\n#\n# NOTE: this function is duplicated in configure-helper.sh, any changes here\n# should be duplicated there as well.\nfunction log-init {\n  # Used by log-* functions.\n  LOG_CLUSTER_ID=${LOG_CLUSTER_ID:-$(get-metadata-value \'instance/attributes/cluster-uid\' \'get-metadata-value-error\')}\n  LOG_INSTANCE_NAME=$(hostname || echo \'hostname-error\')\n  LOG_BOOT_ID=$(journalctl --list-boots | grep -E \'^ *0\' | awk \'{print $2}\' || echo \'journalctl-error\')\n  declare -Ag LOG_START_TIMES\n  declare -ag LOG_TRAP_STACK\n\n  LOG_STATUS_STARTED=\'STARTED\'\n  LOG_STATUS_COMPLETED=\'COMPLETED\'\n  LOG_STATUS_ERROR=\'ERROR\'\n}\n\n# Sets an EXIT trap.\n# Args:\n#   $1:... : the trap command.\n#\n# NOTE: this function is duplicated in configure-helper.sh, any changes here\n# should be duplicated there as well.\nfunction log-trap-push {\n  local t="${*:1}"\n  LOG_TRAP_STACK+=("${t}")\n  # shellcheck disable=2064\n  trap "${t}" EXIT\n}\n\n# Removes and restores an EXIT trap.\n#\n# NOTE: this function is duplicated in configure-helper.sh, any changes here\n# should be duplicated there as well.\nfunction log-trap-pop {\n  # Remove current trap.\n  unset \'LOG_TRAP_STACK[-1]\'\n\n  # Restore previous trap.\n  if [ ${#LOG_TRAP_STACK[@]} -ne 0 ]; then\n    local t="${LOG_TRAP_STACK[-1]}"\n    # shellcheck disable=2064\n    trap "${t}" EXIT\n  else\n    # If no traps in stack, clear.\n    trap EXIT\n  fi\n}\n\n# Logs the end of a bootstrap step that errored.\n# Args:\n#  $1 : bootstrap step name.\n#\n# NOTE: this function is duplicated in configure-helper.sh, any changes here\n# should be duplicated there as well.\nfunction log-error {\n  local bootstep="$1"\n\n  log-proto "${bootstep}" "${LOG_STATUS_ERROR}" "encountered non-zero exit code"\n}\n\n# Wraps a command with bootstrap logging.\n# Args:\n#   $1    : bootstrap step name.\n#   $2... : the command to run.\n#\n# NOTE: this function is duplicated in configure-helper.sh, any changes here\n# should be duplicated there as well.\nfunction log-wrap {\n  local bootstep="$1"\n  local command="${*:2}"\n\n  log-trap-push "log-error ${bootstep}"\n  log-proto "${bootstep}" "${LOG_STATUS_STARTED}"\n  $command\n  log-proto "${bootstep}" "${LOG_STATUS_COMPLETED}"\n  log-trap-pop\n}\n\n# Logs a bootstrap step start. Prefer log-wrap.\n# Args:\n#   $1 : bootstrap step name.\n#\n# NOTE: this function is duplicated in configure-helper.sh, any changes here\n# should be duplicated there as well.\nfunction log-start {\n  local bootstep="$1"\n\n  log-trap-push "log-error ${bootstep}"\n  log-proto "${bootstep}" "${LOG_STATUS_STARTED}"\n}\n\n# Logs a bootstrap step end. Prefer log-wrap.\n# Args:\n#   $1 : bootstrap step name.\n#\n# NOTE: this function is duplicated in configure-helper.sh, any changes here\n# should be duplicated there as well.\nfunction log-end {\n  local bootstep="$1"\n\n  log-proto "${bootstep}" "${LOG_STATUS_COMPLETED}"\n  log-trap-pop\n}\n\n# Writes a log proto to stdout.\n# Args:\n#   $1: bootstrap step name.\n#   $2: status. Either \'STARTED\', \'COMPLETED\', or \'ERROR\'.\n#   $3: optional status reason.\n#\n# NOTE: this function is duplicated in configure-helper.sh, any changes here\n# should be duplicated there as well.\nfunction log-proto {\n  local bootstep="$1"\n  local status="$2"\n  local status_reason="${3:-}"\n\n  # Get current time.\n  local current_time\n  current_time="$(date --utc \'+%s.%N\')"\n  # ...formatted as UTC RFC 3339.\n  local timestamp\n  timestamp="$(date --utc --date="@${current_time}" \'+%FT%T.%NZ\')"\n\n  # Calculate latency.\n  local latency=\'null\'\n  if [ "${status}" == "${LOG_STATUS_STARTED}" ]; then\n    LOG_START_TIMES["${bootstep}"]="${current_time}"\n  else\n    local start_time="${LOG_START_TIMES["${bootstep}"]}"\n    unset \'LOG_START_TIMES[\'"${bootstep}"\']\'\n\n    # Bash cannot do non-integer math, shell out to awk.\n    latency="$(echo "${current_time} ${start_time}" | awk \'{print $1 - $2}\')s"\n\n    # The default latency is null which cannot be wrapped as a string so we must\n    # do it here instead of the printf.\n    latency="\\"${latency}\\""\n  fi\n\n  printf \'[cloud.kubernetes.monitoring.proto.SerialportLog] {"cluster_hash":"%s","vm_instance_name":"%s","boot_id":"%s","timestamp":"%s","bootstrap_status":{"step_name":"%s","status":"%s","status_reason":"%s","latency":%s}}\\n\' \\\n  "${LOG_CLUSTER_ID}" "${LOG_INSTANCE_NAME}" "${LOG_BOOT_ID}" "${timestamp}" "${bootstep}" "${status}" "${status_reason}" "${latency}"\n}\n\n######### Main Function ##########\nlog-init\ndetect_host_info\n\n# Preloader will source this script, and skip the main function. The preloader\n# will choose what to preload by calling install-X functions directly.\n# When configure.sh is sourced by the preload script, $0 and $BASH_SOURCE are\n# different. $BASH_SOURCE still contains the path of configure.sh, while $0 is\n# the path of the preload script.\nif [[ "$0" != "$BASH_SOURCE" && "${IS_PRELOADER:-"false"}" == "true" ]]; then\n  echo "Running in preloader instead of VM bootsrapping. Skipping installation steps as preloader script will source configure.sh and call corresponding functions."\n  return\nfi\n\nlog-start \'ConfigureMain\'\necho "Start to install kubernetes files"\n\n# if install fails, message-of-the-day (motd) will warn at login shell\nlog-wrap \'SetBrokenMotd\' set-broken-motd\n\nKUBE_HOME="/home/kubernetes"\nKUBE_BIN="${KUBE_HOME}/bin"\n\nif [[ "$(is-master)" == "true" ]]; then\n  log-wrap \'InstallHurl\' install-hurl\n  log-wrap \'InstallInplace\' install-inplace\nfi\n\n# download and source kube-env\nlog-wrap \'DownloadKubeEnv\' download-kube-env\nlog-wrap \'SourceKubeEnv\' source "${KUBE_HOME}/kube-env"\n\nlog-wrap \'ConfigureCgroupMode\' configure-cgroup-mode\n\nlog-wrap \'DownloadKubeletConfig\' download-kubelet-config "${KUBE_HOME}/kubelet-config.yaml"\n\nif [[ "${KUBERNETES_MASTER:-}" == "true" ]]; then\n  log-wrap \'DownloadKubeMasterCerts\' download-kube-master-certs\nfi\n\n# ensure chosen container runtime is present\nlog-wrap \'EnsureContainerRuntime\' ensure-container-runtime\n\n# binaries and kube-system manifests\nlog-wrap \'InstallKubeBinaryConfig\' install-kube-binary-config\n\nif [[ "${ENABLE_GCFS:-""}" == "true" ]]; then\n  log-wrap \'InstallRiptide\' install-riptide\nfi\n\n# extra node requirements\nlog-wrap \'InstallExtraNodeRequirements\' install-extra-node-requirements\n\n# download inplace component manifests\nif [[ "${KUBERNETES_MASTER:-}" == "true" ]]; then\n  log-wrap \'InplaceRunOnce\' retry-forever 30 inplace-run-once\nfi\n\necho "Done for installing kubernetes files"\nlog-end \'ConfigureMain\'\n',
            _value: 'value',
          },
          {
            key: 'disable-legacy-endpoints',
            _key: 'key',
            value: 'true',
            _value: 'value',
          },
          {
            key: 'user-data',
            _key: 'key',
            value:
              "#cloud-config\n\nwrite_files:\n  - path: /etc/systemd/system/kube-node-installation.service\n    permissions: '0644'\n    owner: root\n    content: |\n      [Unit]\n      Description=Download and install k8s binaries and configurations\n      After=network-online.target\n\n      [Service]\n      Type=oneshot\n      RemainAfterExit=yes\n      ExecStartPre=/bin/mkdir -p /home/kubernetes/bin\n      ExecStartPre=/bin/mount --bind /home/kubernetes/bin /home/kubernetes/bin\n      ExecStartPre=/bin/mount -o remount,exec /home/kubernetes/bin\n      ExecStartPre=/usr/bin/curl --fail --retry 5 --retry-delay 3 --silent --show-error -H \"X-Google-Metadata-Request: True\" -o /home/kubernetes/bin/configure.sh http://metadata.google.internal/computeMetadata/v1/instance/attributes/configure-sh\n      ExecStartPre=/bin/chmod 544 /home/kubernetes/bin/configure.sh\n      ExecStart=/home/kubernetes/bin/configure.sh\n      StandardOutput=journal+console\n\n      [Install]\n      WantedBy=kubernetes.target\n\n  - path: /etc/systemd/system/kube-node-configuration.service\n    permissions: '0644'\n    owner: root\n    content: |\n      [Unit]\n      Description=Configure kubernetes node\n      After=kube-node-installation.service\n\n      [Service]\n      Type=oneshot\n      RemainAfterExit=yes\n      ExecStartPre=/bin/chmod 544 /home/kubernetes/bin/configure-helper.sh\n      ExecStart=/home/kubernetes/bin/configure-helper.sh\n      StandardOutput=journal+console\n\n      [Install]\n      WantedBy=kubernetes.target\n\n  - path: /etc/systemd/system/kube-container-runtime-monitor.service\n    permissions: '0644'\n    owner: root\n    content: |\n      [Unit]\n      Description=Kubernetes health monitoring for container runtime\n      After=kube-node-configuration.service\n\n      [Service]\n      Restart=always\n      RestartSec=10\n      RemainAfterExit=yes\n      RemainAfterExit=yes\n      ExecStartPre=/bin/chmod 544 /home/kubernetes/bin/health-monitor.sh\n      ExecStart=/home/kubernetes/bin/health-monitor.sh container-runtime\n\n      [Install]\n      WantedBy=kubernetes.target\n\n  - path: /etc/systemd/system/kubelet-monitor.service\n    permissions: '0644'\n    owner: root\n    content: |\n      [Unit]\n      Description=Kubernetes health monitoring for kubelet\n      After=kube-node-configuration.service\n\n      [Service]\n      Restart=always\n      RestartSec=10\n      RemainAfterExit=yes\n      RemainAfterExit=yes\n      ExecStartPre=/bin/chmod 544 /home/kubernetes/bin/health-monitor.sh\n      ExecStart=/home/kubernetes/bin/health-monitor.sh kubelet\n\n      [Install]\n      WantedBy=kubernetes.target\n\n  - path: /etc/systemd/system/kube-logrotate.timer\n    permissions: '0644'\n    owner: root\n    content: |\n      [Unit]\n      Description=Hourly kube-logrotate invocation\n\n      [Timer]\n      OnCalendar=hourly\n\n      [Install]\n      WantedBy=kubernetes.target\n\n  - path: /etc/systemd/system/kube-logrotate.service\n    permissions: '0644'\n    owner: root\n    content: |\n      [Unit]\n      Description=Kubernetes log rotation\n      After=kube-node-configuration.service\n\n      [Service]\n      Type=oneshot\n      ExecStart=-/usr/sbin/logrotate /etc/logrotate.conf\n\n      [Install]\n      WantedBy=kubernetes.target\n\n  - path: /etc/systemd/system/kubernetes.target\n    permissions: '0644'\n    owner: root\n    content: |\n      [Unit]\n      Description=Kubernetes\n\n      [Install]\n      WantedBy=multi-user.target\n\n  - path: /etc/modprobe.d/sunrpc.conf\n    permissions: '0644'\n    owner: root\n    # The GKE metadata server uses ports 987-989, so the sunrpc range should be restricted to be below.\n    content: |\n      options sunrpc max_resvport=986\n\nruncmd:\n - systemctl daemon-reload\n - systemctl enable kube-node-installation.service\n - systemctl enable kube-node-configuration.service\n - systemctl enable kube-container-runtime-monitor.service\n - systemctl enable kubelet-monitor.service\n - systemctl enable kube-logrotate.timer\n - systemctl enable kube-logrotate.service\n - systemctl enable kubernetes.target\n - systemctl start kubernetes.target\n",
            _value: 'value',
          },
          {
            key: 'kube-env',
            _key: 'key',
            value:
              'ALLOCATE_NODE_CIDRS: "true"\nAPI_SERVER_TEST_LOG_LEVEL: --v=3\nAUTOSCALER_ENV_VARS: kube_reserved=cpu=1060m,memory=256Mi,ephemeral-storage=5Gi;node_labels=cloud.google.com/gke-boot-disk=pd-balanced,cloud.google.com/gke-container-runtime=containerd,cloud.google.com/gke-cpu-scaling-level=2,cloud.google.com/gke-logging-variant=DEFAULT,cloud.google.com/gke-max-pods-per-node=110,cloud.google.com/gke-nodepool=default-pool,cloud.google.com/gke-os-distribution=cos,cloud.google.com/machine-family=e2,cloud.google.com/private-node=false;arch=amd64;os=linux;os_distribution=cos;evictionHard=memory.available=100Mi,nodefs.available=10%,nodefs.inodesFree=5%,pid.available=10%\nCA_CERT: LS0tLS1CRUdJTiBDRVJUSUZJQ0FURS0tLS0tCk1JSUVMVENDQXBXZ0F3SUJBZ0lSQVB3c29yQmFwQTZhdjIxZTkvNVR1Tnd3RFFZSktvWklodmNOQVFFTEJRQXcKTHpFdE1Dc0dBMVVFQXhNa1pUZzVZV1V4WmpjdE1EWTRaUzAwTURkbUxXRmlaalF0WWpabVl6YzRNRGd4WTJFMgpNQ0FYRFRJek1ESXlOVEF4TURreE1sb1lEekl3TlRNd01qRTNNREl3T1RFeVdqQXZNUzB3S3dZRFZRUURFeVJsCk9EbGhaVEZtTnkwd05qaGxMVFF3TjJZdFlXSm1OQzFpTm1aak56Z3dPREZqWVRZd2dnR2lNQTBHQ1NxR1NJYjMKRFFFQkFRVUFBNElCandBd2dnR0tBb0lCZ1FDeFJFOUxvM1dsVWkvK1VEVkxRaTlGaVNPeEFiTEdZa1p2MEpJSgpKZFA3Z0I2dFVlOFZMbklZMUNDZ01MTkN6bTloNzBlVzQ3MldzN3FpQVVIcE5IWC8zNENXZjNLMFVoSldlT3czCkFPb1lUYjJMVmVFUDhrQnRFOWErUzlXU0J3cXRIb1BTMXBuM082OWJoU3ZJc21BUkUveURwVm4vN2pWV0dOV2QKL0JSbkx6d1A2TnIvcERnVFduV3BGamFpTWI3Uk12NnlHVDJFMTkrZDlNdzg2aDJSUzBIY3F5SFpma3E3U3owbwpXdVhnWmc4TnFLTHZCbFB5QXhJQk85VG9rTCszdUZNVFNjWUs3RjB2SFFDQW9Fd1BCOXQ3Y1c1L1oxL1FtZURrCnA5R21lSElzRExkd3NjR05Gd2l6VVdhWDd0Ry9JTk5NczBvcjIyUS9Wa0NwZk1qdVh2aTZ5VEZJQU5Mak1XNm8KNFlHQ2Z1am5KZDRVcHY5ckYzUTFXTzByYnY0d04wSi8zWG96dWpWS0lUREtYY0tlVXQxN0tQQnZvb2R6TmR3NgpYWTNGdVRLb3N0c2ZKT3p2U1I4Z01WRHNyemh4UnphTSs5eEFxVkUvcmxXSEVzdXVrbE9iYXRVTmdiWUdma1UyCndRc0lmZFBIMnVsNFJrMzlobGdiQmZvbXhHTUNBd0VBQWFOQ01FQXdEZ1lEVlIwUEFRSC9CQVFEQWdJRU1BOEcKQTFVZEV3RUIvd1FGTUFNQkFmOHdIUVlEVlIwT0JCWUVGQ3hObU1aMFpBdFk3ZzUraEYzb3lXOUl3ZkRsTUEwRwpDU3FHU0liM0RRRUJDd1VBQTRJQmdRQ2NFMkV2WEhrbTAyZnZiWnNqeWk5LzZ1dzg1WXZBVi9jektJU1RxaElRCkpjbGZ5bzEyWFR1TVZNb0dnblZJWXM3S2lSREF5Z20zb2lrSFZDNnhDMVJlY1UxREZUazYzNHVMQlBKWHlNV2MKbnA4ZnhheHA5M1h1SzR2RVdYMlMxaTRvV3BIRjFNQlJlNzR2OHZBTElRV1BRVEZkczg3L1ZiZk9oTENBUFVxZQozdFJUdG83aEYya2k2Um9vVGNmbHlWZXlVUURjR1hvWElCejZBaUZHaUsveUtpVVdDczZYQXNhSUtzRHdXUTFPCkx4OURQcHEyS2FWT0lZMWYzU2x6MlpEdEtINEgxL0xmUG80VThGT0RaNmMzTWxVQXFjYTB4RU5IbGRsY3dzR2cKQkNxWDIvWXdPOHcvMnBmT1VsMUNpR1hOZVdYK3lhdDlMeVFlMlRqUmFQMDNpWkFsK05TRGJUWDZvbDZFZzlKRQppMitRSTZDNlFNMThFblpiR3RiblRwZGQ0VForb0xLRlRkcGFrZStmT3BHM3JIWnFaNFl5emRBR3VMc3ZTTEh3CnRBVFhMYmNQY2ppVkRldWNvb0gzV0dnLzFZZ2tMTjlXMGxaaHE5SzhBd2laaWFnOU9aMnhSVlhaT0FObzV1VnQKcnhRdjY2a0pwZVVJOWdERmxVSUF4aFE9Ci0tLS0tRU5EIENFUlRJRklDQVRFLS0tLS0K\nCLUSTER_IP_RANGE: 10.36.0.0/14\nCLUSTER_NAME: container-cluster\nCNI_HASH: ba28765e2939d398dc101ff5543e62a14d132a113102b371af8da86722a4dfbfb3cc5121e6cbdb349e5d9d892e66f034ba24d0b4acd2f1df942c0cd9bcc5723a\nCNI_SHA1: a687a7150d8201ac374b1915829c80ab3cf0c774\nCNI_STORAGE_PATH: https://storage.googleapis.com/gke-release/cni-plugins/v1.0.1-gke.4\nCNI_STORAGE_URL_BASE: https://storage.googleapis.com/gke-release/cni-plugins\nCNI_TAR_PREFIX: cni-plugins-linux-amd64-\nCNI_VERSION: v1.0.1-gke.4\nCONNTRACK_EXEMPT_HC_MS: "true"\nCONTAINER_RUNTIME: containerd\nCONTAINER_RUNTIME_ENDPOINT: unix:///run/containerd/containerd.sock\nCONTAINER_RUNTIME_NAME: containerd\nCONTAINERD_MAX_CONTAINER_LOG_LINE: "262144"\nCREATE_BOOTSTRAP_KUBECONFIG: "false"\nDETECT_LOCAL_MODE: NodeCIDR\nDNS_DOMAIN: cluster.local\nDNS_SERVER_IP: 10.34.16.10\nDOCKER_REGISTRY_MIRROR_URL: https://mirror.gcr.io\nELASTICSEARCH_LOGGING_REPLICAS: "1"\nENABLE_CLUSTER_DNS: "true"\nENABLE_CLUSTER_LOGGING: "false"\nENABLE_CLUSTER_MONITORING: none\nENABLE_CLUSTER_REGISTRY: "false"\nENABLE_CLUSTER_UI: "true"\nENABLE_L7_LOADBALANCING: glbc\nENABLE_LATEST_NPD: "true"\nENABLE_METADATA_AGENT: ""\nENABLE_METRICS_SERVER: "true"\nENABLE_NODE_LOGGING: "false"\nENABLE_NODE_PROBLEM_DETECTOR: standalone\nENABLE_NODE_REGISTRATION_CHECKER: "true"\nENABLE_NODELOCAL_DNS: "false"\nENABLE_SYSCTL_TUNING: "true"\nENV_TIMESTAMP: "2023-02-25T02:09:11+00:00"\nEXEC_AUTH_PLUGIN_HASH: 5e3d7c0504132820d5625aac230056becc23a20a6c0040afadf123f36c6d32b73e4625640881ec3b62e76846cfc1789d036486fc78ee6cdf40666d2dfe6ba356\nEXEC_AUTH_PLUGIN_LICENSE_URL: https://storage.googleapis.com/gke-prod-binaries/gke-exec-auth-plugin/d741bb92df4f39f2fb7201460f70c861d50e442c/LICENSE\nEXEC_AUTH_PLUGIN_SHA1: 8fa5a3a7c7229f1b22a9d5ce9ff7192cf1f02336\nEXEC_AUTH_PLUGIN_URL: https://storage.googleapis.com/gke-prod-binaries/gke-exec-auth-plugin/d741bb92df4f39f2fb7201460f70c861d50e442c/linux_amd64/gke-exec-auth-plugin\nEXTRA_DOCKER_OPTS: --insecure-registry 10.0.0.0/8\nEXTRA_POD_SYSCTLS: net.ipv6.conf.all.disable_ipv6=1,net.ipv6.conf.default.disable_ipv6=1\nFEATURE_GATES: DynamicKubeletConfig=false,InTreePluginAWSUnregister=true,InTreePluginAzureDiskUnregister=true,InTreePluginOpenStackUnregister=true,InTreePluginvSphereUnregister=true,RotateKubeletServerCertificate=true,ExecProbeTimeout=false,CSIMigrationGCE=true\nFLUENTD_CONTAINER_RUNTIME_SERVICE: containerd\nHEAPSTER_USE_NEW_STACKDRIVER_RESOURCES: "true"\nHEAPSTER_USE_OLD_STACKDRIVER_RESOURCES: "false"\nHPA_USE_REST_CLIENTS: "true"\nINSTANCE_PREFIX: gke-container-cluster-a0a3e53b\nKUBE_ADDON_REGISTRY: k8s.gcr.io\nKUBE_CLUSTER_DNS: 10.34.16.10\nKUBE_DOCKER_REGISTRY: gke.gcr.io\nKUBE_MANIFESTS_TAR_HASH: fbc9a61dc4be8e83437923e0c75edd4fd676fb4508ccd3dcf584b35bdca529153fbae38ad43cbf9e08cb483ce9a25ebd62250b836aa3e2a6962869bce1d4b71f\nKUBE_MANIFESTS_TAR_URL: https://storage.googleapis.com/gke-release/kubernetes/release/v1.24.9-gke.3200/kubernetes-manifests.tar.gz,https://storage.googleapis.com/gke-release-eu/kubernetes/release/v1.24.9-gke.3200/kubernetes-manifests.tar.gz,https://storage.googleapis.com/gke-release-asia/kubernetes/release/v1.24.9-gke.3200/kubernetes-manifests.tar.gz\nKUBE_PROXY_TOKEN: 9O1YJPrtODv-FtyqzG1RVVCLJwAIuv8OQfNFgjCnpVc=\nKUBELET_ARGS: --v=2 --cloud-provider=gce --experimental-mounter-path=/home/kubernetes/containerized_mounter/mounter\n  --cert-dir=/var/lib/kubelet/pki/ --kubeconfig=/var/lib/kubelet/kubeconfig --max-pods=110\n  --volume-plugin-dir=/home/kubernetes/flexvolume --node-status-max-images=25 --container-runtime=remote\n  --container-runtime-endpoint=unix:///run/containerd/containerd.sock --runtime-cgroups=/system.slice/containerd.service\n  --registry-qps=10 --registry-burst=20\nKUBERNETES_MASTER: "false"\nKUBERNETES_MASTER_NAME: 10.128.0.10\nLOAD_IMAGE_COMMAND: ctr -n=k8s.io images import\nLOGGING_DESTINATION: ""\nLOGGING_STACKDRIVER_RESOURCE_TYPES: ""\nMONITORING_FLAG_SET: "true"\nNETWORK_PROVIDER: kubenet\nNODE_LOCAL_SSDS_EXT: ""\nNON_MASQUERADE_CIDR: 0.0.0.0/0\nREMOUNT_VOLUME_PLUGIN_DIR: "true"\nREQUIRE_METADATA_KUBELET_CONFIG_FILE: "true"\nSALT_TAR_HASH: ""\nSALT_TAR_URL: https://storage.googleapis.com/gke-release/kubernetes/release/v1.24.9-gke.3200/kubernetes-salt.tar.gz,https://storage.googleapis.com/gke-release-eu/kubernetes/release/v1.24.9-gke.3200/kubernetes-salt.tar.gz,https://storage.googleapis.com/gke-release-asia/kubernetes/release/v1.24.9-gke.3200/kubernetes-salt.tar.gz\nSERVER_BINARY_TAR_HASH: 24196c1780bdca80878000fd0130609e1c48196823c4281b175cb8f1b7a13880a2317f651cd7b904e4816cc6b9654c063a19db0b06df31a40fa617631f5a7cc4\nSERVER_BINARY_TAR_URL: https://storage.googleapis.com/gke-release/kubernetes/release/v1.24.9-gke.3200/kubernetes-server-linux-amd64.tar.gz,https://storage.googleapis.com/gke-release-eu/kubernetes/release/v1.24.9-gke.3200/kubernetes-server-linux-amd64.tar.gz,https://storage.googleapis.com/gke-release-asia/kubernetes/release/v1.24.9-gke.3200/kubernetes-server-linux-amd64.tar.gz\nSERVICE_CLUSTER_IP_RANGE: 10.34.16.0/20\nSTACKDRIVER_ENDPOINT: https://logging.googleapis.com\nSYSCTL_OVERRIDES: ""\nTPM_BOOTSTRAP_CERT: LS0tLS1CRUdJTiBDRVJUSUZJQ0FURS0tLS0tCk1JSURyRENDQWhTZ0F3SUJBZ0lSQU5kZDY4VUkwUkI2YndITFhUd0pMVFF3RFFZSktvWklodmNOQVFFTEJRQXcKTHpFdE1Dc0dBMVVFQXhNa1pUZzVZV1V4WmpjdE1EWTRaUzAwTURkbUxXRmlaalF0WWpabVl6YzRNRGd4WTJFMgpNQjRYRFRJek1ESXlOVEF5TURjeE0xb1hEVEk0TURJeU5EQXlNRGt4TTFvd0hERWFNQmdHQTFVRUF4TVJhM1ZpClpXeGxkQzFpYjI5MGMzUnlZWEF3Z2dFaU1BMEdDU3FHU0liM0RRRUJBUVVBQTRJQkR3QXdnZ0VLQW9JQkFRRG4KaFlRUFVsY1hYU2RaeEc1cG5lVkFqcjJHUnA1QXcvUWxNQXE5c0FOeGEzdXRlTldaZjhQZFkydDNKNTRQN2FWNQp6OGYvVXRlMlhMVDVhRjJSYmtxZnNIRkdyci80N1ZjdmxNWmJ2TGx3aTc5eEpFaVA3ZjVGKzhYZEpwUm1pdHpoClZsb3J0N001aEY1cHlJUklLNnBGRUpTMDRmNVIyc01wZE9QUUk0R3V2SmR5M3hQZCtmdytIbUZpb1JreU80aW0KUUdwMWlhclZGTGxGRERxbm5CRE0rcGx3VkxxczkrOG56QUwzRnFXM0p4a2xqYm1CZ1NkcEZrNGpPN1Q4eHo0VQptbjBMY1dlZjRzN28raklTZlVNdFFhYlV2SWloZkNYUXgvbkVWbURqVXN2U3dHMWo4bitHS0twR2doaE11amJ3CnZSbUo0ajhIb0x6MU9UTk9zWmk3QWdNQkFBR2pWakJVTUE0R0ExVWREd0VCL3dRRUF3SUZvREFUQmdOVkhTVUUKRERBS0JnZ3JCZ0VGQlFjREFqQU1CZ05WSFJNQkFmOEVBakFBTUI4R0ExVWRJd1FZTUJhQUZDeE5tTVowWkF0WQo3ZzUraEYzb3lXOUl3ZkRsTUEwR0NTcUdTSWIzRFFFQkN3VUFBNElCZ1FBaTA1byt0YlIxb0JwRFl1TGJmUUx4CjFFengwaU5BRWh4YmdlbEswY0U1OWN0aHlJYlBuZUU4bWViZkNITUMxV2xnRnFmaXF5R1VDOFo4aStKRE83blAKUG5uWFg4WDZnMTFsM1A1OS9mdlo5cWJ0b3gxaXhjRi9kQkVLNXQrRDNJR1YxdHFyTExsdnNuZkVWWVRBcXNjUQpVYUhFbnNhZHpKbEZmM1pnbzJQN1dETG1HMUlqaGYxVWRkcTVpNDA4dFg2Q0V0NTJlQTVpdldSc2JsZllHK29iCkcxT3ZqMU5jNGdTYmttQlVmSmlDNnVJUm1FekdCNGNlbzZEWnFuUDBBRFNFdlV3ZmVRcnVncnphQmQ1VHE2WGEKdFlOTVNubFRMZzRHQW1TcDVQdEcvMUJPWDdGazBzcVJ4eFBjTVpZSmJxVzlhUHVweTUwU2dUYkQwK3ZvQ0VVTgpmemt0MVExYldWTkJNajlKR3ZRR3ZIZU42WnptcHBZWUE5VGt1UmZOVUlrWlE5OU5GZ1FrVEYvd1R2bi83eGdMCkEwS2g4R05nR1Q2ejVkNXVzbXJtUUxjTXlBeFNKMkVqWnBLV3FHQVdDa1RyZFJNeXVUb01iZWtRWklldjdSREkKMlN5WENQOWlrSHBsZHduQ0pLRmVCcC9Rc3hZRkcrV3hYaXh1bjhlL3YyST0KLS0tLS1FTkQgQ0VSVElGSUNBVEUtLS0tLQo=\nTPM_BOOTSTRAP_KEY: LS0tLS1CRUdJTiBSU0EgUFJJVkFURSBLRVktLS0tLQpNSUlFb2dJQkFBS0NBUUVBNTRXRUQxSlhGMTBuV2NSdWFaM2xRSTY5aGthZVFNUDBKVEFLdmJBRGNXdDdyWGpWCm1YL0QzV05yZHllZUQrMmxlYy9ILzFMWHRseTArV2hka1c1S243QnhScTYvK08xWEw1VEdXN3k1Y0l1L2NTUkkKaiszK1JmdkYzU2FVWm9yYzRWWmFLN2V6T1lSZWFjaUVTQ3VxUlJDVXRPSCtVZHJES1hUajBDT0JycnlYY3Q4VAozZm44UGg1aFlxRVpNanVJcGtCcWRZbXExUlM1UlF3NnA1d1F6UHFaY0ZTNnJQZnZKOHdDOXhhbHR5Y1pKWTI1CmdZRW5hUlpPSXp1MC9NYytGSnA5QzNGbm4rTE82UG95RW4xRExVR20xTHlJb1h3bDBNZjV4RlpnNDFMTDBzQnQKWS9KL2hpaXFSb0lZVExvMjhMMFppZUkvQjZDODlUa3pUckdZdXdJREFRQUJBb0lCQUZ3WEM1UmNtQysrNmV3Vwo2aVF3bmdPencwY3B4OERUTU1XcCtsdkJLMTF0OTEvazlIRitGSloyK1VRSUNpTWp6L0pINTdGemJrSW5WZ1R1CnNta3FpWnhEUG90eTd3RkF4ckV5YUVRTktXWE84SE04ajNCUXBoZUlNZ2ZwVkpZRkhoNnpqbUpkUzNqUllneUoKcWJSYlNmcjJ3Vy9CaEx0aVhNYWNyQkVhVG5jRjR6c1BrcFB6UVZDcHBOeG1vNnhBdVhZTW84am9VOVJmOEJzQwpndTNRaHZwUHdWZHFFeEJTY3dYSHBuOCt0RFZFaEhzSDIwYlpBbW8vSkxXWktlWXVTUlowdGpEdzZCY3hZQXVMCjl1RjNFMlcralZKSTVNbDEzM0Z3UXFOeEFJRzRidlpJVDF4RWpGQThRZUZDK2xZeWwrVXZZMVh0MkNXWkhvMHoKaTRtclI4RUNnWUVBODROYUQwc21ZR0U5bjliY2JqbG85MU9BN1ZzL1ZTUVh6cnVHWW4yNGNzSzJQc0FiaTMxZApKUS8xQVkxeTdUTlU5WFZkZ0tvUmlZbmY5c0NKNWo5QmVxUHRqK1pySnpWSDAxdmFNRWEvTllXek1hZUxwU3ZOCkRvYzZIb3g2ZlRpSjlsUi9IcmxjN0M1ODNNSmJLYjhweGN4RXhza1BOVVJnUE4vOGxlcC93TE1DZ1lFQTgyUy8KbkQ3Yy9CcXR0c005T1NUYWhtbzN5b01YNDdwTXo0K1YrRjhmRlJOYWd6eEUzYkVhSmRCbUwyd3VXaFRodDViRgpDZFY0RnRRQWF1YTk2VTBpbjRkN0NER1FiMldHRFlpSGFaQ0dnQk1YVXpDQ0YrQzlmNkJ5MUdMV083WGFUc1RhCkR2SUo5a2tycFFCdWQ5VGtGNERlTnlBSU5KWGVjNGQ4dHpBS085a0NnWUJmNXJFSEtOOTZRWkdWYTNid2FlZXUKejlJTXFFenU2UUgvUnRjTDN0dFBSdU9qSHVFNk5Dc0V0NTRUK0hMMGU2elA1bUxta3hQSkNPV05OaEtZL1B4NgpvaWlpN1dueHpRZjJjMHdnaXh3dXBmTUdjU2VMNnc0YzFLRE0reUlhUXJRQ3NSQkhOMVVqSnNQQjVVRWwxY1ZMCndzQ3JVTytPV05sVjRCaUhxZ3lhQlFLQmdFdkNMVDRGOXlUbGJQSzVQS0kveldFUFNNUlpINk43aHBNSW4yYUsKdlJNRFRpWVJLV0pUME02NldrUWlpUjd5NXZzTkM5R3V4MDFidWJHTWxzbzZmeTltclMzMHQzOWsrMS9WQWtraQplaXI5UmtKWGsvYTR0bU0yWHVlcXlBSVg3WmFkQVQ2cnFkd21GRmFzbHJYbjV3TkYwbVVZTEZXcDNHN2JXajl1CnpaQ3BBb0dBRnNQbUNRaTdzUS9BSjcrZFZ3U1dwQmhLM2RuWEtkT24xNDRFbHZLMUM1MUlnV3gxeW0zcS9FU3YKaWVUeEZnWEpHZk5jV05CeGgxcFl3bFp3NlgvakxQTHVYRk9TVkhRMlJTMWIxNy9rVngrcktrREJJbmpvWDBUdApJSUdHcWZRblFaSUJxUlNRNmhRYm9uN1lWS2txSFBTWDloWXZGdjFrT3Axc3F6cXpKdXc9Ci0tLS0tRU5EIFJTQSBQUklWQVRFIEtFWS0tLS0tCg==\nVOLUME_PLUGIN_DIR: /home/kubernetes/flexvolume\nZONE: us-central1-b\n',
            _value: 'value',
          },
          {
            key: 'cluster-uid',
            _key: 'key',
            value:
              'a0a3e53b591948db98106af9326b676c5739104f414c4f9db4244bd5a38c6ebf',
            _value: 'value',
          },
          {
            key: 'cluster-location',
            _key: 'key',
            value: 'us-central1-b',
            _value: 'value',
          },
        ],
        kind: 'compute#metadata',
        _kind: 'kind',
        fingerprint: 'PQcpVUVo1TQ=',
        _fingerprint: 'fingerprint',
      },
      _metadata: 'metadata',
      startRestricted: false,
      _startRestricted: 'startRestricted',
      shieldedInstanceIntegrityPolicy: {
        updateAutoLearnPolicy: true,
        _updateAutoLearnPolicy: 'updateAutoLearnPolicy',
      },
      _shieldedInstanceIntegrityPolicy: 'shieldedInstanceIntegrityPolicy',
      labelFingerprint: 'zRe0IjgzyKU=',
      _labelFingerprint: 'labelFingerprint',
      status: 'RUNNING',
      _status: 'status',
      machineType:
        'https://www.googleapis.com/compute/v1/projects/vng-cvt/zones/us-central1-b/machineTypes/e2-micro',
      _machineType: 'machineType',
      fingerprint: '1FiB9PAkR8U=',
      _fingerprint: 'fingerprint',
      scheduling: {
        nodeAffinities: [],
        provisioningModel: 'STANDARD',
        _provisioningModel: 'provisioningModel',
        onHostMaintenance: 'MIGRATE',
        _onHostMaintenance: 'onHostMaintenance',
        preemptible: false,
        _preemptible: 'preemptible',
        automaticRestart: true,
        _automaticRestart: 'automaticRestart',
      },
      _scheduling: 'scheduling',
      networkPerformanceConfig: {
        totalEgressBandwidthTier: 'DEFAULT',
        _totalEgressBandwidthTier: 'totalEgressBandwidthTier',
      },
      _networkPerformanceConfig: 'networkPerformanceConfig',
      cpuPlatform: 'Intel Broadwell',
      _cpuPlatform: 'cpuPlatform',
      lastStartTimestamp: '2023-02-27T22:04:34.109-08:00',
      _lastStartTimestamp: 'lastStartTimestamp',
      selfLink:
        'https://www.googleapis.com/compute/v1/projects/vng-cvt/zones/us-central1-b/instances/gke-container-cluster-default-pool-417b9f92-fs2h',
      _selfLink: 'selfLink',
      deletionProtection: false,
      _deletionProtection: 'deletionProtection',
      cvtMachineTypeInfo: {
        accelerators: [],
        scratchDisks: [],
        id: '334002',
        _id: 'id',
        kind: 'compute#machineType',
        _kind: 'kind',
        name: 'e2-micro',
        _name: 'name',
        zone: 'us-central1-b',
        _zone: 'zone',
        creationTimestamp: '1969-12-31T16:00:00.000-08:00',
        _creationTimestamp: 'creationTimestamp',
        imageSpaceGb: 0,
        _imageSpaceGb: 'imageSpaceGb',
        memoryMb: 1024,
        _memoryMb: 'memoryMb',
        maximumPersistentDisksSizeGb: '3072',
        _maximumPersistentDisksSizeGb: 'maximumPersistentDisksSizeGb',
        guestCpus: 2,
        _guestCpus: 'guestCpus',
        description:
          'Efficient Instance, 2 vCPU (1/8 shared physical core) and 1 GB RAM',
        _description: 'description',
        selfLink:
          'https://www.googleapis.com/compute/v1/projects/vng-cvt/zones/us-central1-b/machineTypes/e2-micro',
        _selfLink: 'selfLink',
        maximumPersistentDisks: 16,
        _maximumPersistentDisks: 'maximumPersistentDisks',
        isSharedCpu: true,
        _isSharedCpu: 'isSharedCpu',
      },
    },
  },
  [CONTAINER_RESOURCE.POD]: {
    metadata: {
      creationTimestamp: '2023-02-28T06:05:02.000Z',
      generateName: 'standard-node-fbf4b6b5f-',
      labels: {
        app: 'standard-node',
        'pod-template-hash': 'fbf4b6b5f',
      },
      managedFields: [
        {
          apiVersion: 'v1',
          fieldsType: 'FieldsV1',
          fieldsV1: {
            'f:metadata': {
              'f:generateName': {},
              'f:labels': {
                '.': {},
                'f:app': {},
                'f:pod-template-hash': {},
              },
              'f:ownerReferences': {
                '.': {},
                'k:{"uid":"d320c423-9f2b-4a57-b7b7-85fa687bf319"}': {},
              },
            },
            'f:spec': {
              'f:containers': {
                'k:{"name":"kubernete-sample-sha256-1"}': {
                  '.': {},
                  'f:image': {},
                  'f:imagePullPolicy': {},
                  'f:name': {},
                  'f:resources': {},
                  'f:terminationMessagePath': {},
                  'f:terminationMessagePolicy': {},
                },
              },
              'f:dnsPolicy': {},
              'f:enableServiceLinks': {},
              'f:restartPolicy': {},
              'f:schedulerName': {},
              'f:securityContext': {},
              'f:terminationGracePeriodSeconds': {},
            },
          },
          manager: 'kube-controller-manager',
          operation: 'Update',
          time: '2023-02-28T06:05:02.000Z',
        },
        {
          apiVersion: 'v1',
          fieldsType: 'FieldsV1',
          fieldsV1: {
            'f:status': {
              'f:conditions': {
                'k:{"type":"ContainersReady"}': {
                  '.': {},
                  'f:lastProbeTime': {},
                  'f:lastTransitionTime': {},
                  'f:status': {},
                  'f:type': {},
                },
                'k:{"type":"Initialized"}': {
                  '.': {},
                  'f:lastProbeTime': {},
                  'f:lastTransitionTime': {},
                  'f:status': {},
                  'f:type': {},
                },
                'k:{"type":"Ready"}': {
                  '.': {},
                  'f:lastProbeTime': {},
                  'f:lastTransitionTime': {},
                  'f:status': {},
                  'f:type': {},
                },
              },
              'f:containerStatuses': {},
              'f:hostIP': {},
              'f:phase': {},
              'f:podIP': {},
              'f:podIPs': {
                '.': {},
                'k:{"ip":"10.36.1.3"}': {
                  '.': {},
                  'f:ip': {},
                },
              },
              'f:startTime': {},
            },
          },
          manager: 'kubelet',
          operation: 'Update',
          subresource: 'status',
          time: '2023-02-28T06:11:19.000Z',
        },
      ],
      name: 'standard-node-fbf4b6b5f-jjrf6',
      namespace: 'dathm-ns',
      ownerReferences: [
        {
          apiVersion: 'apps/v1',
          blockOwnerDeletion: true,
          controller: true,
          kind: 'ReplicaSet',
          name: 'standard-node-fbf4b6b5f',
          uid: 'd320c423-9f2b-4a57-b7b7-85fa687bf319',
        },
      ],
      resourceVersion: '2258851',
      uid: '04ac45c5-5a1a-4d7d-8cba-b0778d88adf5',
    },
    spec: {
      containers: [
        {
          image:
            'gcr.io/vng-cvt/github.com/minhdat/kubernete-sample@sha256:dc9bd6e2c8342e974fa18b3b1619399771c3091f4922e06361ce030add911b43',
          imagePullPolicy: 'IfNotPresent',
          name: 'kubernete-sample-sha256-1',
          resources: {},
          terminationMessagePath: '/dev/termination-log',
          terminationMessagePolicy: 'File',
          volumeMounts: [
            {
              mountPath: '/var/run/secrets/kubernetes.io/serviceaccount',
              name: 'kube-api-access-5lk5q',
              readOnly: true,
            },
          ],
        },
      ],
      dnsPolicy: 'ClusterFirst',
      enableServiceLinks: true,
      nodeName: 'gke-container-cluster-default-pool-417b9f92-fs2h',
      preemptionPolicy: 'PreemptLowerPriority',
      priority: 0,
      restartPolicy: 'Always',
      schedulerName: 'default-scheduler',
      securityContext: {},
      serviceAccount: 'default',
      serviceAccountName: 'default',
      terminationGracePeriodSeconds: 30,
      tolerations: [
        {
          effect: 'NoExecute',
          key: 'node.kubernetes.io/not-ready',
          operator: 'Exists',
          tolerationSeconds: 300,
        },
        {
          effect: 'NoExecute',
          key: 'node.kubernetes.io/unreachable',
          operator: 'Exists',
          tolerationSeconds: 300,
        },
      ],
      volumes: [
        {
          name: 'kube-api-access-5lk5q',
          projected: {
            defaultMode: 420,
            sources: [
              {
                serviceAccountToken: {
                  expirationSeconds: 3607,
                  path: 'token',
                },
              },
              {
                configMap: {
                  items: [
                    {
                      key: 'ca.crt',
                      path: 'ca.crt',
                    },
                  ],
                  name: 'kube-root-ca.crt',
                },
              },
              {
                downwardAPI: {
                  items: [
                    {
                      fieldRef: {
                        apiVersion: 'v1',
                        fieldPath: 'metadata.namespace',
                      },
                      path: 'namespace',
                    },
                  ],
                },
              },
            ],
          },
        },
      ],
    },
    status: {
      conditions: [
        {
          lastProbeTime: null,
          lastTransitionTime: '2023-02-28T06:05:01.000Z',
          status: 'True',
          type: 'Initialized',
        },
        {
          lastProbeTime: null,
          lastTransitionTime: '2023-02-28T06:11:19.000Z',
          status: 'True',
          type: 'Ready',
        },
        {
          lastProbeTime: null,
          lastTransitionTime: '2023-02-28T06:11:19.000Z',
          status: 'True',
          type: 'ContainersReady',
        },
        {
          lastProbeTime: null,
          lastTransitionTime: '2023-02-28T06:05:02.000Z',
          status: 'True',
          type: 'PodScheduled',
        },
      ],
      containerStatuses: [
        {
          containerID:
            'containerd://b4e7f65f37afef467388baf9da0f3ebc8a4247290e40ee16db97eb3a6b97af56',
          image:
            'sha256:5708a510d333405f0b7724911520426ba55cfdfb97291ac2dbe0d681f2910a18',
          imageID:
            'gcr.io/vng-cvt/github.com/minhdat/kubernete-sample@sha256:dc9bd6e2c8342e974fa18b3b1619399771c3091f4922e06361ce030add911b43',
          lastState: {},
          name: 'kubernete-sample-sha256-1',
          ready: true,
          restartCount: 0,
          started: true,
          state: {
            running: {
              startedAt: '2023-02-28T06:11:18.000Z',
            },
          },
        },
      ],
      hostIP: '10.128.0.16',
      phase: 'Running',
      podIP: '10.36.1.3',
      podIPs: [
        {
          ip: '10.36.1.3',
        },
      ],
      qosClass: 'BestEffort',
      startTime: '2023-02-28T06:05:01.000Z',
    },
  },
  [CONTAINER_RESOURCE.NAMESPACE]: {
    metadata: {
      creationTimestamp: '2023-02-25T02:20:39.000Z',
      labels: {
        'kubernetes.io/metadata.name': 'dathm-ns',
      },
      managedFields: [
        {
          apiVersion: 'v1',
          fieldsType: 'FieldsV1',
          fieldsV1: {
            'f:metadata': {
              'f:labels': {
                '.': {},
                'f:kubernetes.io/metadata.name': {},
              },
            },
          },
          manager: 'GoogleCloudConsole',
          operation: 'Update',
          time: '2023-02-25T02:20:39.000Z',
        },
      ],
      name: 'dathm-ns',
      resourceVersion: '4948',
      uid: '3dab09ca-f61a-414e-b6f4-d20bbf375fe4',
    },
    spec: {
      finalizers: ['kubernetes'],
    },
    status: {
      phase: 'Active',
    },
  },
}
