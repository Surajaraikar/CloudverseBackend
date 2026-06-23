import { ResourceTypeEnum } from '../../src/common/enums/resource-types.enum'

export const RECOMMENDATION_INSIGHT_SEED = {
  GCP: {
    [ResourceTypeEnum.CPU_USAGE_RECOMMENDER_INSIGHT]: [
      {
        name: `projects/176519024527/locations/asia-southeast1-a/insightTypes/google.compute.instance.CpuUsageInsight/insights/[RANDOM_UUID]`,
        description: `In the last 7 days for 95% of the time, CPU usage was greater than or equal to 100%. Please see insight's content for more information.`,
        insightSubtype: 'HIGH_CPU_USAGE',
        state: 'ACTIVE',
        category: 'PERFORMANCE',
        location: '',
        variant: {
          etag: '"e1634edaa9886e25"',
          name: 'projects/176519024527/locations/asia-southeast1-a/insightTypes/google.compute.instance.CpuUsageInsight/insights/c87a352a-4897-4a72-848b-499e36e151a8',
          content: {
            points: [
              { sampleProbability: 0.05, quantileFunctionValue: 1 },
              { sampleProbability: 0.1, quantileFunctionValue: 1 },
              { sampleProbability: 0.2, quantileFunctionValue: 1 },
              { sampleProbability: 0.5, quantileFunctionValue: 1 },
              { sampleProbability: 0.8, quantileFunctionValue: 1 },
              { sampleProbability: 0.9, quantileFunctionValue: 1 },
              { sampleProbability: 0.95, quantileFunctionValue: 1 },
            ],
          },
          category: 'PERFORMANCE',
          severity: 'LOW',
          stateInfo: { state: 'ACTIVE' },
          description:
            "In the last 7 days for 95% of the time, CPU usage was greater than or equal to 100%. Please see insight's content for more information.",
          insightSubtype: 'HIGH_CPU_USAGE',
          lastRefreshTime: '2022-12-27T08:08:08Z',
          targetResources: [
            '//compute.googleapis.com/projects/ts-engineering-337304/zones/asia-southeast1-a/instances/thanhnl-ce-gcp-p23ifp34',
          ],
          observationPeriod: '604800s',
          associatedRecommendations: [
            {
              recommendation:
                'projects/176519024527/locations/asia-southeast1-a/recommenders/google.compute.instance.MachineTypeRecommender/recommendations/0edbdcf6-0471-4a7b-a56d-044123081722',
            },
          ],
        },
        recommenderInsightCloudId: '[RANDOM_UUID]',
      },
      {
        name: `projects/176519024527/locations/us-west1-c/insightTypes/google.compute.instance.CpuUsageInsight/insights/[RANDOM_UUID]`,
        description: `In the last 14 days for 97% of the time, CPU usage was lower than or equal to 10%.`,
        insightSubtype: 'LOW_CPU_USAGE',
        state: 'ACTIVE',
        category: 'PERFORMANCE',
        location: '',
        variant: {
          etag: '"2e83440d4af4eb06"',
          name: 'projects/176519024527/locations/us-west1-c/insightTypes/google.compute.instance.CpuUsageInsight/insights/ce85cfdc-11ec-4e3f-a7a2-4892f530a3e8',
          content: {
            points: [{ sampleProbability: 0.97, quantileFunctionValue: 0.1 }],
          },
          category: 'PERFORMANCE',
          severity: 'LOW',
          stateInfo: { state: 'ACTIVE' },
          description:
            'In the last 14 days for 97% of the time, CPU usage was lower than or equal to 10%.',
          insightSubtype: 'LOW_CPU_USAGE',
          lastRefreshTime: '2022-12-21T07:54:45Z',
          targetResources: [
            '//compute.googleapis.com/projects/ts-engineering-337304/zones/us-west1-c/instances/quanlh2-ce-gcp-jj7wajys',
          ],
          observationPeriod: '1227600s',
          associatedRecommendations: [
            {
              recommendation:
                'projects/176519024527/locations/us-west1-c/recommenders/google.compute.instance.IdleResourceRecommender/recommendations/56dab8b8-a2ce-47a6-b1d6-6713835a9aea',
            },
          ],
        },
        recommenderInsightCloudId: '[RANDOM_UUID]',
      },
      {
        name: `projects/176519024527/locations/us-west1-c/insightTypes/google.compute.instance.CpuUsageInsight/insights/[RANDOM_UUID]`,
        description: `In the last 5 days for 97% of the time, CPU usage was lower than or equal to 4%.`,
        insightSubtype: 'LOW_CPU_USAGE',
        state: 'ACTIVE',
        category: 'PERFORMANCE',
        location: '',
        variant: {
          etag: '"0f627c24e4de8151"',
          name: 'projects/176519024527/locations/asia-southeast1-b/insightTypes/google.compute.instance.CpuUsageInsight/insights/d82d625c-7830-4f1e-b2e2-164a07a012cb',
          content: {
            points: [{ sampleProbability: 0.97, quantileFunctionValue: 0.04 }],
          },
          category: 'PERFORMANCE',
          severity: 'LOW',
          stateInfo: { state: 'ACCEPTED' },
          description:
            'In the last 5 days for 97% of the time, CPU usage was lower than or equal to 4%.',
          insightSubtype: 'LOW_CPU_USAGE',
          lastRefreshTime: '2022-12-07T08:05:20Z',
          targetResources: [
            '//compute.googleapis.com/projects/ts-engineering-337304/zones/asia-southeast1-b/instances/thuonghh-ce-gcp-s5r0x67a',
          ],
          observationPeriod: '448200s',
          associatedRecommendations: [
            {
              recommendation:
                'projects/176519024527/locations/asia-southeast1-b/recommenders/google.compute.instance.IdleResourceRecommender/recommendations/f24be792-8a68-4c75-a005-297f8774928a',
            },
          ],
        },
        recommenderInsightCloudId: '[RANDOM_UUID]',
      },
      {
        name: `projects/176519024527/locations/us-west1-c/insightTypes/google.compute.instance.CpuUsageInsight/insights/[RANDOM_UUID]`,
        description: `In the last 7 days for 97% of the time, CPU usage was lower than or equal to 2%.`,
        insightSubtype: 'LOW_CPU_USAGE',
        state: 'ACTIVE',
        category: 'PERFORMANCE',
        location: '',
        variant: {
          etag: '"062200900b031898"',
          name: 'projects/176519024527/locations/asia-east2-c/insightTypes/google.compute.instance.CpuUsageInsight/insights/76e33f1d-9a86-48ce-a024-34adc9828e30',
          content: {
            points: [{ sampleProbability: 0.97, quantileFunctionValue: 0.02 }],
          },
          category: 'PERFORMANCE',
          severity: 'LOW',
          stateInfo: { state: 'ACCEPTED' },
          description:
            'In the last 7 days for 97% of the time, CPU usage was lower than or equal to 2%.',
          insightSubtype: 'LOW_CPU_USAGE',
          lastRefreshTime: '2022-12-19T08:07:15Z',
          targetResources: [
            '//compute.googleapis.com/projects/ts-engineering-337304/zones/asia-east2-c/instances/phongnvd-ce-gcp-i278ybfb',
          ],
          observationPeriod: '622800s',
          associatedRecommendations: [
            {
              recommendation:
                'projects/176519024527/locations/asia-east2-c/recommenders/google.compute.instance.IdleResourceRecommender/recommendations/36caf65b-d355-4cc4-b9a4-7cb40b8d5be3',
            },
          ],
        },
        recommenderInsightCloudId: '[RANDOM_UUID]',
      },
    ],

    [ResourceTypeEnum.NETWORK_USAGE_RECOMMENDER_INSIGHT]: [
      {
        name: `projects/176519024527/locations/asia-east2-b/insightTypes/google.compute.instance.NetworkThroughputInsight/insights/[RANDOM_UUID]`,
        description:
          'In the last 14 days for 95% of the time, sent network throughput was lower than or equal to 500 B/s.',
        insightSubtype: 'LOW_SENT_NETWORK_THROUGHPUT',
        state: 'ACTIVE',
        category: 'PERFORMANCE',
        location: '',
        variant: {
          etag: '"9ba74618a3e99e54"',
          name: 'projects/176519024527/locations/asia-east2-b/insightTypes/google.compute.instance.NetworkThroughputInsight/insights/74b01918-6664-4fd7-815d-8923967d5cb8',
          content: {
            points: [{ sampleProbability: 0.95, quantileFunctionValue: 1000 }],
          },
          category: 'PERFORMANCE',
          severity: 'LOW',
          stateInfo: { state: 'ACTIVE' },
          description:
            'In the last 14 days for 95% of the time, sent network throughput was lower than or equal to 1000 B/s.',
          insightSubtype: 'LOW_SENT_NETWORK_THROUGHPUT',
          lastRefreshTime: '2022-12-27T08:07:08Z',
          targetResources: [
            '//compute.googleapis.com/projects/ts-engineering-337304/zones/asia-east2-b/instances/baobd2-ce-gcp-1h3mac0r',
          ],
          observationPeriod: '1229400s',
          associatedRecommendations: [
            {
              recommendation:
                'projects/176519024527/locations/asia-east2-b/recommenders/google.compute.instance.IdleResourceRecommender/recommendations/1cfbf8fc-bfff-4600-b068-4b54b5344933',
            },
          ],
        },
        recommenderInsightCloudId: '[RANDOM_UUID]',
      },
      {
        name: `projects/176519024527/locations/asia-east2-b/insightTypes/google.compute.instance.NetworkThroughputInsight/insights/[RANDOM_UUID]`,
        description:
          'In the last 7 days for 95% of the time, sent network throughput was lower than or equal to 200 B/s.',
        insightSubtype: 'LOW_SENT_NETWORK_THROUGHPUT',
        state: 'ACTIVE',
        category: 'PERFORMANCE',
        location: '',
        variant: {
          etag: '"0a91aa8d2badf56e"',
          name: 'projects/176519024527/locations/asia-east2-c/insightTypes/google.compute.instance.NetworkThroughputInsight/insights/905e035c-dfd4-4c20-95a9-c62b2fd141b8',
          content: {
            points: [{ sampleProbability: 0.95, quantileFunctionValue: 100 }],
          },
          category: 'PERFORMANCE',
          severity: 'LOW',
          stateInfo: { state: 'ACCEPTED' },
          description:
            'In the last 7 days for 95% of the time, sent network throughput was lower than or equal to 2000 B/s.',
          insightSubtype: 'LOW_SENT_NETWORK_THROUGHPUT',
          lastRefreshTime: '2022-12-19T08:07:15Z',
          targetResources: [
            '//compute.googleapis.com/projects/ts-engineering-337304/zones/asia-east2-c/instances/phongnvd-ce-gcp-i278ybfb',
          ],
          observationPeriod: '622800s',
          associatedRecommendations: [
            {
              recommendation:
                'projects/176519024527/locations/asia-east2-c/recommenders/google.compute.instance.IdleResourceRecommender/recommendations/36caf65b-d355-4cc4-b9a4-7cb40b8d5be3',
            },
          ],
        },
        recommenderInsightCloudId: '[RANDOM_UUID]',
      },
      {
        name: `projects/176519024527/locations/asia-east2-b/insightTypes/google.compute.instance.NetworkThroughputInsight/insights/[RANDOM_UUID]`,
        description:
          'In the last 5 days for 95% of the time, sent network throughput was lower than or equal to 500 B/s.',
        insightSubtype: 'LOW_SENT_NETWORK_THROUGHPUT',
        state: 'ACTIVE',
        category: 'PERFORMANCE',
        location: '',
        variant: {
          etag: '"6b3c34e308994061"',
          name: 'projects/176519024527/locations/asia-east2-c/insightTypes/google.compute.instance.NetworkThroughputInsight/insights/db99fe2f-e4d3-48e4-b722-33ef46f0c4b5',
          content: {
            points: [{ sampleProbability: 0.95, quantileFunctionValue: 500 }],
          },
          category: 'PERFORMANCE',
          severity: 'LOW',
          stateInfo: { state: 'ACCEPTED' },
          description:
            'In the last 5 days for 95% of the time, sent network throughput was lower than or equal to 500 B/s.',
          insightSubtype: 'LOW_SENT_NETWORK_THROUGHPUT',
          lastRefreshTime: '2022-12-07T08:10:36Z',
          targetResources: [
            '//compute.googleapis.com/projects/ts-engineering-337304/zones/asia-east2-c/instances/ducnv6-ce-gcp-tks1itkp',
          ],
          observationPeriod: '448200s',
          associatedRecommendations: [
            {
              recommendation:
                'projects/176519024527/locations/asia-east2-c/recommenders/google.compute.instance.IdleResourceRecommender/recommendations/909d8a02-5d15-4e20-b819-6d243a16f113',
            },
          ],
        },
        recommenderInsightCloudId: '[RANDOM_UUID]',
      },
      {
        name: `projects/176519024527/locations/asia-east2-b/insightTypes/google.compute.instance.NetworkThroughputInsight/insights/[RANDOM_UUID]`,
        description:
          'In the last 14 days for 95% of the time, received network throughput was lower than or equal to 150000 B/s.',
        insightSubtype: 'LOW_RECEIVED_NETWORK_THROUGHPUT',
        state: 'ACTIVE',
        category: 'PERFORMANCE',
        location: '',
        variant: {
          etag: '"0078c718a9fbb6e6"',
          name: 'projects/176519024527/locations/asia-east2-c/insightTypes/google.compute.instance.NetworkThroughputInsight/insights/a5961f59-f1d3-4561-a195-96e5ddce7cf0',
          content: {
            points: [{ sampleProbability: 0.95, quantileFunctionValue: 1500 }],
          },
          category: 'PERFORMANCE',
          severity: 'LOW',
          stateInfo: { state: 'ACTIVE' },
          description:
            'In the last 14 days for 95% of the time, received network throughput was lower than or equal to 150000 B/s.',
          insightSubtype: 'LOW_RECEIVED_NETWORK_THROUGHPUT',
          lastRefreshTime: '2022-12-21T07:58:15Z',
          targetResources: [
            '//compute.googleapis.com/projects/ts-engineering-337304/zones/asia-east2-c/instances/locvb-ce-gcp-7n6z97pw',
          ],
          observationPeriod: '1227600s',
          associatedRecommendations: [
            {
              recommendation:
                'projects/176519024527/locations/asia-east2-c/recommenders/google.compute.instance.IdleResourceRecommender/recommendations/fb445278-e720-4918-8e79-82760b16a686',
            },
          ],
        },
        recommenderInsightCloudId: '[RANDOM_UUID]',
      },
      {
        name: `projects/176519024527/locations/asia-east2-b/insightTypes/google.compute.instance.NetworkThroughputInsight/insights/[RANDOM_UUID]`,
        description:
          'In the last 7 days for 95% of the time, received network throughput was lower than or equal to 30000 B/s.',
        insightSubtype: 'LOW_RECEIVED_NETWORK_THROUGHPUT',
        state: 'ACTIVE',
        category: 'PERFORMANCE',
        location: '',
        variant: {
          etag: '"d42141866b894bb0"',
          name: 'projects/176519024527/locations/asia-southeast1-a/insightTypes/google.compute.instance.NetworkThroughputInsight/insights/ffae8c43-a194-40cb-8397-122678a0789b',
          content: {
            points: [{ sampleProbability: 0.95, quantileFunctionValue: 300 }],
          },
          category: 'PERFORMANCE',
          severity: 'LOW',
          stateInfo: { state: 'ACTIVE' },
          description:
            'In the last 7 days for 95% of the time, received network throughput was lower than or equal to 30000 B/s.',
          insightSubtype: 'LOW_RECEIVED_NETWORK_THROUGHPUT',
          lastRefreshTime: '2022-12-27T08:03:09Z',
          targetResources: [
            '//compute.googleapis.com/projects/ts-engineering-337304/zones/asia-southeast1-a/instances/nhiennha-ce-gcp-v091fjpb',
          ],
          observationPeriod: '624600s',
          associatedRecommendations: [
            {
              recommendation:
                'projects/176519024527/locations/asia-southeast1-a/recommenders/google.compute.instance.IdleResourceRecommender/recommendations/a00dabb3-ffe2-4c18-b493-3e76c5b6937f',
            },
          ],
        },
        recommenderInsightCloudId: '[RANDOM_UUID]',
      },
      {
        name: `projects/176519024527/locations/asia-east2-b/insightTypes/google.compute.instance.NetworkThroughputInsight/insights/[RANDOM_UUID]`,
        description:
          'In the last 5 days for 95% of the time, received network throughput was lower than or equal to 50000 B/s.',
        insightSubtype: 'LOW_RECEIVED_NETWORK_THROUGHPUT',
        state: 'ACTIVE',
        category: 'PERFORMANCE',
        location: '',
        variant: {
          etag: '"915c095bd531b07a"',
          name: 'projects/176519024527/locations/asia-east2-c/insightTypes/google.compute.instance.NetworkThroughputInsight/insights/7eef83c4-96f4-40d0-9718-fb8665bb63fb',
          content: {
            points: [{ sampleProbability: 0.95, quantileFunctionValue: 500 }],
          },
          category: 'PERFORMANCE',
          severity: 'LOW',
          stateInfo: { state: 'ACCEPTED' },
          description:
            'In the last 5 days for 95% of the time, received network throughput was lower than or equal to 50000 B/s.',
          insightSubtype: 'LOW_RECEIVED_NETWORK_THROUGHPUT',
          lastRefreshTime: '2022-12-07T08:10:36Z',
          targetResources: [
            '//compute.googleapis.com/projects/ts-engineering-337304/zones/asia-east2-c/instances/ducnv6-ce-gcp-tks1itkp',
          ],
          observationPeriod: '448200s',
          associatedRecommendations: [
            {
              recommendation:
                'projects/176519024527/locations/asia-east2-c/recommenders/google.compute.instance.IdleResourceRecommender/recommendations/909d8a02-5d15-4e20-b819-6d243a16f113',
            },
          ],
        },
        recommenderInsightCloudId: '[RANDOM_UUID]',
      },
    ],
  },
}

export const RECOMMENDATION_TYPE = {
  AWS: {
    [ResourceTypeEnum.RIGHTSIZING_RECOMMENDER]: [
      {
        description:
          'We recommend that you modify your underutilized t2.nano instance to a t3.nano instance to save an estimated [SAVING_COST] per month.',
        provider: 'AWS',
        recommendationCloudId: '[CLOUD_ID]-Modify-t3.nano',
        priority: 'MEDIUM',
        potentialSaving: '[SAVING_COST]',
        currencyUnit: 'USD',
        cloudState: 'ACTIVE',
        action: 'Modify',
        category: 'COST',
        variant: {
          AccountId: '788343489357',
          CurrentInstance: {
            Tags: [
              {
                Key: 'user:cloudverse-aws-id',
                Values: ['i-08f376bd5f6451191'],
              },
              {
                Key: 'user:cloudverse-cloud-id',
                Values: ['i-08f376bd5f6451191'],
              },
            ],
            ResourceId: 'i-08f376bd5f6451191',
            MonthlyCost: '41.9975952381',
            CurrencyCode: 'USD',
            InstanceName: 'doraemon',
            ResourceDetails: {
              EC2ResourceDetails: {
                Sku: 'J23MFJ7UXYN9HFKS',
                Vcpu: '2',
                Memory: '4 GiB',
                Region: 'Asia Pacific (Singapore)',
                Storage: 'EBS only',
                Platform: 'Linux/UNIX',
                InstanceType: 't2.medium',
                HourlyOnDemandRate: '0.0584000000',
                NetworkPerformance: 'Low to Moderate',
              },
            },
            ResourceUtilization: {
              EC2ResourceUtilization: {
                EBSResourceUtilization: {
                  EbsReadOpsPerSecond: '98.1',
                  EbsWriteOpsPerSecond: '398.51666666666665',
                  EbsReadBytesPerSecond: '1252303.05',
                  EbsWriteBytesPerSecond: '1.2109830733333332E7',
                },
                NetworkResourceUtilization: {
                  NetworkInBytesPerSecond: '28455.508333333335',
                  NetworkOutBytesPerSecond: '204.91055555555556',
                  NetworkPacketsInPerSecond: '18.94888888888889',
                  NetworkPacketsOutPerSecond: '3.8133333333333335',
                },
                MaxCpuUtilizationPercentage: '38.75',
                MaxMemoryUtilizationPercentage: '',
                MaxStorageUtilizationPercentage: '',
              },
            },
            OnDemandHoursInLookbackPeriod: '331.0',
            TotalRunningHoursInLookbackPeriod: '331.0',
            ReservationCoveredHoursInLookbackPeriod: '0.0',
            SavingsPlansCoveredHoursInLookbackPeriod: '0.0',
          },
          RightsizingType: 'Modify',
          FindingReasonCodes: [],
          ModifyRecommendationDetail: {
            TargetInstances: [
              {
                CurrencyCode: 'USD',
                ResourceDetails: {
                  EC2ResourceDetails: {
                    Sku: 'USWP83ASNCY4BSQF',
                    Vcpu: '2',
                    Memory: '4 GiB',
                    Region: 'Asia Pacific (Singapore)',
                    Storage: 'EBS only',
                    Platform: 'Linux/UNIX',
                    InstanceType: 't3.medium',
                    HourlyOnDemandRate: '0.0528000000',
                    NetworkPerformance: 'Up to 5 Gigabit',
                  },
                },
                PlatformDifferences: [
                  'HYPERVISOR',
                  'NETWORK_INTERFACE',
                  'STORAGE_INTERFACE',
                ],
                EstimatedMonthlyCost: '37.9704285714',
                DefaultTargetInstance: true,
                EstimatedMonthlySavings: '4.0271666667',
                ExpectedResourceUtilization: {
                  EC2ResourceUtilization: {
                    MaxCpuUtilizationPercentage: '47.173913043478265',
                    MaxMemoryUtilizationPercentage: '',
                    MaxStorageUtilizationPercentage: '',
                  },
                },
              },
            ],
          },
        },
        state: 'ACTIVE',
        regionId: '',
        title: 'Modify instance [CLOUD_ID]',
        type: 'ASSET',
      },
    ],
    [ResourceTypeEnum.ADVISOR_CHECK_RECOMMENDER]: [
      {
        description: `Checks buckets in Amazon Simple Storage Service (Amazon S3) that have open access permissions or allow access to any authenticated AWS user. Bucket permissions that grant List access can result in higher than expected charges if objects in the bucket are listed by unintended users at a high frequency. Bucket permissions that grant Upload/Delete access create potential security vulnerabilities by allowing users that to add, modify, or remove items in a bucket.<br>
      <br>
      <h4 class='headerBodyStyle'>Alert Criteria</h4><br>
      Yellow: The bucket ACL allows List access for "Everyone" or "Any Authenticated AWS User".<br>
      Yellow: A bucket policy allows any kind of open access.<br>
      Yellow: Bucket policy has statements that grant public access. The “Block public and cross-account access to buckets that have public policies” setting is turned on and has restricted access to only authorized users of that account until public statements are removed.<br>
      Yellow: Trusted Advisor does not have permission to check the policy, or the policy could not be evaluated for other reasons.<br>
      Red: The bucket ACL allows Upload/Delete access for "Everyone" or "Any Authenticated AWS User".<br>
      <br>
      <h4 class='headerBodyStyle'>Recommended Action</h4><br>
      If a bucket allows open access, determine if open access is truly needed. If not, update the bucket permissions to restrict access to the owner or specific users. Use Amazon S3 Block Public Access to control the settings that allow public access to your data. See <a href="https://docs.aws.amazon.com/AmazonS3/latest/user-guide/set-permissions.html" target="_blank">Setting Bucket and Object Access Permissions</a>.<br>
      <br>
      <h4 class='headerBodyStyle'>Additional Resources</h4><br>
      <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-access-control.html" target="_blank">Managing Access Permissions to Your Amazon S3 Resources</a>`,
        provider: 'AWS',
        recommendationCloudId: '[RANDOM_UUID]',
        priority: 'MEDIUM',
        cloudState: 'UNKOWN',
        action: '',
        category: 'SECURITY',
        variant: {
          id: 'Pfx0RwqBli',
          name: 'Amazon S3 Bucket Permissions',
          category: 'security',
          metadata: [
            'Region Name',
            'Region API Parameter',
            'Bucket Name',
            'ACL Allows List',
            'ACL Allows Upload/Delete',
            'Status',
            'Policy Allows Access',
            'Ignored Bucket Name',
          ],
          description:
            'Checks buckets in Amazon Simple Storage Service (Amazon S3) that have open access permissions or allow access to any authenticated AWS user. Bucket permissions that grant List access can result in higher than expected charges if objects in the bucket are listed by unintended users at a high frequency. Bucket permissions that grant Upload/Delete access create potential security vulnerabilities by allowing users that to add, modify, or remove items in a bucket.<br>\n<br>\n<h4 class=\'headerBodyStyle\'>Alert Criteria</h4><br>\nYellow: The bucket ACL allows List access for "Everyone" or "Any Authenticated AWS User".<br>\nYellow: A bucket policy allows any kind of open access.<br>\nYellow: Bucket policy has statements that grant public access. The “Block public and cross-account access to buckets that have public policies” setting is turned on and has restricted access to only authorized users of that account until public statements are removed.<br>\nYellow: Trusted Advisor does not have permission to check the policy, or the policy could not be evaluated for other reasons.<br>\nRed: The bucket ACL allows Upload/Delete access for "Everyone" or "Any Authenticated AWS User".<br>\n<br>\n<h4 class=\'headerBodyStyle\'>Recommended Action</h4><br>\nIf a bucket allows open access, determine if open access is truly needed. If not, update the bucket permissions to restrict access to the owner or specific users. Use Amazon S3 Block Public Access to control the settings that allow public access to your data. See <a href="https://docs.aws.amazon.com/AmazonS3/latest/user-guide/set-permissions.html" target="_blank">Setting Bucket and Object Access Permissions</a>.<br>\n<br>\n<h4 class=\'headerBodyStyle\'>Additional Resources</h4><br>\n<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-access-control.html" target="_blank">Managing Access Permissions to Your Amazon S3 Resources</a>',
          trustedAdvisorCheckResult: {
            status: 'ok',
            checkId: 'Pfx0RwqBli',
            timestamp: '2022-12-21T07:38:55Z',
            flaggedResources: [
              {
                region: 'us-east-1',
                status: 'ok',
                metadata: [
                  'us-east-1',
                  'us-east-1',
                  'mcpcur',
                  'No',
                  'No',
                  'Green',
                  'Block Public Access Enabled',
                ],
                resourceId: 'HdONo22Zddgq-r9xDOHikhb09cOT6PWM0X71G0ftXBU',
                isSuppressed: false,
              },
              {
                region: 'us-east-1',
                status: 'ok',
                metadata: [
                  'us-east-1',
                  'us-east-1',
                  'cloudverse-test',
                  'No',
                  'No',
                  'Green',
                  'Block Public Access Enabled',
                ],
                resourceId: 'XczeUU5WvXUFHSjG3rc8oCZTgcJ3Z6KBjfxWm0kspSE',
                isSuppressed: false,
              },
              {
                region: 'us-east-1',
                status: 'ok',
                metadata: [
                  'us-east-1',
                  'us-east-1',
                  'test-cost-by-cloudverse-tag',
                  'No',
                  'No',
                  'Green',
                  'Block Public Access Enabled',
                ],
                resourceId: 'xnJlgv7fWL29wcpZYHTBUFGEvelYuoNj57QErtVoIsc',
                isSuppressed: false,
              },
            ],
            resourcesSummary: {
              resourcesFlagged: 0,
              resourcesIgnored: 0,
              resourcesProcessed: 3,
              resourcesSuppressed: 0,
            },
            categorySpecificSummary: {
              costOptimizing: {
                estimatedMonthlySavings: 0,
                estimatedPercentMonthlySavings: 0,
              },
            },
          },
          trustedAdvisorCheckSummary: {
            status: 'ok',
            checkId: 'Pfx0RwqBli',
            timestamp: '2022-12-21T07:38:55Z',
            resourcesSummary: {
              resourcesFlagged: 0,
              resourcesIgnored: 0,
              resourcesProcessed: 3,
              resourcesSuppressed: 0,
            },
            hasFlaggedResources: false,
            categorySpecificSummary: {
              costOptimizing: {
                estimatedMonthlySavings: 0,
                estimatedPercentMonthlySavings: 0,
              },
            },
          },
        },
        title: 'Amazon S3 Bucket Permissions',
        state: 'ACTIVE',
        type: 'ACCOUNT',
      },
      {
        description: `Checks for usage that is more than 80% of the IAM Users Limit. Values are based on a snapshot, so your current usage might differ. Limit and usage data can take up to 24 hours to reflect any changes. In cases where limits have been recently increased, you may temporarily see utilization that exceeds the limit.<br>
      <br>
      <h4 class='headerBodyStyle'>Alert Criteria</h4><br>
      Yellow: 80% of limit reached.<br>
      Red: 100% of limit reached.<br>
      Blue: Trusted Advisor was unable to retrieve utilization or limits in one or more regions.<br>
      <br>
      <h4 class='headerBodyStyle'>Recommended Action</h4><br>
      If you expect to exceed a service limit, request an increase directly from the <a href="https://us-east-1.console.aws.amazon.com/servicequotas/home?region=us-east-1" target="_blank">Service Quotas</a> console. If Service Quotas doesn’t support your service yet, you can create a support case in <a href="https://aws.amazon.com/support/createCase?type=service_limit_increase" target="_blank">Support Center</a>.<br>
      <br>
      <h4 class='headerBodyStyle'>Additional Resources</h4><br>
      <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-limits.html" target="_blank">IAM Limits</a>`,
        provider: 'AWS',
        recommendationCloudId: '[RANDOM_UUID]',
        priority: '',
        cloudState: 'UNKOWN',
        action: '',
        category: 'SERVICE_LIMITS',
        variant: {
          id: 'qS7VV0l7J9',
          name: 'IAM Users',
          category: 'service_limits',
          metadata: [
            'Region',
            'Service',
            'Limit Name',
            'Limit Amount',
            'Current Usage',
            'Status',
          ],
          description:
            'Checks for usage that is more than 80% of the IAM Users Limit. Values are based on a snapshot, so your current usage might differ. Limit and usage data can take up to 24 hours to reflect any changes. In cases where limits have been recently increased, you may temporarily see utilization that exceeds the limit.<br>\n<br>\n<h4 class=\'headerBodyStyle\'>Alert Criteria</h4><br>\nYellow: 80% of limit reached.<br>\nRed: 100% of limit reached.<br>\nBlue: Trusted Advisor was unable to retrieve utilization or limits in one or more regions.<br>\n<br>\n<h4 class=\'headerBodyStyle\'>Recommended Action</h4><br>\nIf you expect to exceed a service limit, request an increase directly from the <a href="https://us-east-1.console.aws.amazon.com/servicequotas/home?region=us-east-1" target="_blank">Service Quotas</a> console. If Service Quotas doesn’t support your service yet, you can create a support case in <a href="https://aws.amazon.com/support/createCase?type=service_limit_increase" target="_blank">Support Center</a>.<br>\n<br>\n<h4 class=\'headerBodyStyle\'>Additional Resources</h4><br>\n<a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-limits.html" target="_blank">IAM Limits</a>',
          trustedAdvisorCheckResult: {
            status: 'ok',
            checkId: 'qS7VV0l7J9',
            timestamp: '2022-12-21T19:35:56Z',
            flaggedResources: [
              {
                status: 'ok',
                metadata: ['-', 'IAM', 'Users', '5000', '4', 'Green'],
                resourceId: 'Y_-SzFTk3SNkdD8xaT3HvjhOh1sEKfml492_wAkyDE0',
                isSuppressed: false,
              },
            ],
            resourcesSummary: {
              resourcesFlagged: 0,
              resourcesIgnored: 0,
              resourcesProcessed: 1,
              resourcesSuppressed: 0,
            },
            categorySpecificSummary: {
              costOptimizing: {
                estimatedMonthlySavings: 0,
                estimatedPercentMonthlySavings: 0,
              },
            },
          },
          trustedAdvisorCheckSummary: {
            status: 'ok',
            checkId: 'qS7VV0l7J9',
            timestamp: '2022-12-21T19:35:56Z',
            resourcesSummary: {
              resourcesFlagged: 0,
              resourcesIgnored: 0,
              resourcesProcessed: 1,
              resourcesSuppressed: 0,
            },
            hasFlaggedResources: false,
            categorySpecificSummary: {
              costOptimizing: {
                estimatedMonthlySavings: 0,
                estimatedPercentMonthlySavings: 0,
              },
            },
          },
        },
        title: 'IAM Users',
        state: 'ACTIVE',
        type: 'ACCOUNT',
      },
      {
        description: `Checks for DB instances that are deployed in a single Availability Zone. Multi-AZ deployments enhance database availability by synchronously replicating to a standby instance in a different Availability Zone. During planned database maintenance or the failure of a DB instance or Availability Zone, Amazon RDS automatically fails over to the standby so that database operations can resume quickly without administrative intervention. Because Multi-AZ deployments for the SQL Server engine use a different mechanism for synchronization, this check does not examine SQL Server instances.<br>
        <br>
        <h4 class='headerBodyStyle'>Alert Criteria</h4><br>
        Yellow: A DB instance is deployed in a single Availability Zone.<br>
        <br>
        <h4 class='headerBodyStyle'>Recommended Action</h4><br>
        If your application requires high availability, modify your DB instance to enable Multi-AZ deployment. See <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html" target="_blank">High Availability (Multi-AZ)</a>.<br>
        <br>
        <h4 class='headerBodyStyle'>Additional Resources</h4><br>
        <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.RegionsAndAvailabilityZones.html" target="_blank">Regions and Availability Zones</a>`,
        provider: 'AWS',
        recommendationCloudId: '[RANDOM_UUID]',
        priority: 'MEDIUM',
        cloudState: 'UNKNOWN',
        action: '',
        category: 'FAULT_TOLERANCE',
        variant: {
          id: 'f2iK5R6Dep',
          name: 'Amazon RDS Multi-AZ',
          category: 'fault_tolerance',
          metadata: [
            'Region/AZ',
            'DB Instance',
            'VPC ID',
            'Multi-AZ',
            'Status',
          ],
          description:
            'Checks for DB instances that are deployed in a single Availability Zone. Multi-AZ deployments enhance database availability by synchronously replicating to a standby instance in a different Availability Zone. During planned database maintenance or the failure of a DB instance or Availability Zone, Amazon RDS automatically fails over to the standby so that database operations can resume quickly without administrative intervention. Because Multi-AZ deployments for the SQL Server engine use a different mechanism for synchronization, this check does not examine SQL Server instances.<br>\n<br>\n<h4 class=\'headerBodyStyle\'>Alert Criteria</h4><br>\nYellow: A DB instance is deployed in a single Availability Zone.<br>\n<br>\n<h4 class=\'headerBodyStyle\'>Recommended Action</h4><br>\nIf your application requires high availability, modify your DB instance to enable Multi-AZ deployment. See <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html" target="_blank">High Availability (Multi-AZ)</a>.<br>\n<br>\n<h4 class=\'headerBodyStyle\'>Additional Resources</h4><br>\n<a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.RegionsAndAvailabilityZones.html" target="_blank">Regions and Availability Zones</a>',
          trustedAdvisorCheckResult: {
            status: 'warning',
            checkId: 'f2iK5R6Dep',
            timestamp: '2022-12-27T12:20:51Z',
            flaggedResources: [
              {
                region: 'ap-southeast-1',
                status: 'warning',
                metadata: [
                  'ap-southeast-1a',
                  'rds-postgre-test-01',
                  'vpc-0b07475dae86ebffb',
                  'false',
                  'Yellow',
                ],
                resourceId: 'zk4dWlcffSHOpAqeYwl6D6WuxpGdzNh89IuQKkVN-9I',
                isSuppressed: false,
              },
            ],
            resourcesSummary: {
              resourcesFlagged: 1,
              resourcesIgnored: 0,
              resourcesProcessed: 1,
              resourcesSuppressed: 0,
            },
            categorySpecificSummary: {
              costOptimizing: {
                estimatedMonthlySavings: 0,
                estimatedPercentMonthlySavings: 0,
              },
            },
          },
          trustedAdvisorCheckSummary: {
            status: 'warning',
            checkId: 'f2iK5R6Dep',
            timestamp: '2022-12-27T12:20:51Z',
            resourcesSummary: {
              resourcesFlagged: 1,
              resourcesIgnored: 0,
              resourcesProcessed: 1,
              resourcesSuppressed: 0,
            },
            hasFlaggedResources: true,
            categorySpecificSummary: {
              costOptimizing: {
                estimatedMonthlySavings: 0,
                estimatedPercentMonthlySavings: 0,
              },
            },
          },
        },
        title: 'Amazon RDS Multi-AZ',
        state: 'ACTIVE',
        type: 'ACCOUNT',
      },
      {
        description: `Checks the configuration of your Amazon Relational Database Service (Amazon RDS) for any DB instances that appear to be idle. If a DB instance has not had a connection for a prolonged period of time, you can delete the instance to reduce costs. If persistent storage is needed for data on the instance, you can use lower-cost options such as taking and retaining a DB snapshot. Manually created DB snapshots are retained until you delete them.<br> 
        <br> 
        <h4 class='headerBodyStyle'>Alert Criteria</h4><br> 
        Yellow: An active DB instance has not had a connection in the last 7 days.<br> 
        <br> 
        <h4 class='headerBodyStyle'>Recommended Action</h4><br> 
        Consider taking a snapshot of the idle DB instance and then either stopping it or deleting it. Stopping the DB instance removes some of the costs for it, but does not remove storage costs. A stopped instance keeps all automated backups based upon the configured retention period. Stopping a DB instance usually incurs additional costs when compared to deleting the instance and then retaining only the final snapshot. See <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_StopInstance.html" an Amazon RDS DB Instance Temporarily</a> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html" target="_blank">Deleting a DB Instance with a Final Snapshot</a>.<br> 
        <br> 
        <h4 class='headerBodyStyle'>Additional Resources</h4><br> 
        <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_CommonTasks.BackupRestore.html" target="_blank">Back Up and Restore</a>`,
        provider: 'AWS',
        recommendationCloudId: '[RANDOM_UUID]',
        priority: 'MEDIUM',
        potentialSaving: '[SAVING_COST]',
        currencyUnit: 'USD',
        cloudState: 'ACTIVE',
        action: '',
        category: 'COST_OPTIMIZING',
        variant: {
          id: 'Ti39halfu8',
          name: 'Amazon RDS Idle DB Instances',
          category: 'cost_optimizing',
          metadata: [
            'Region',
            'DB Instance Name',
            'Multi-AZ',
            'Instance Type',
            'Storage Provisioned (GB)',
            'Days Since Last Connection',
            'Estimated Monthly Savings (On Demand)',
          ],
          description:
            'Checks the configuration of your Amazon Relational Database Service (Amazon RDS) for any DB instances that appear to be idle. If a DB instance has not had a connection for a prolonged period of time, you can delete the instance to reduce costs. If persistent storage is needed for data on the instance, you can use lower-cost options such as taking and retaining a DB snapshot. Manually created DB snapshots are retained until you delete them.<br> \n<br> \n<h4 class=\'headerBodyStyle\'>Alert Criteria</h4><br> \nYellow: An active DB instance has not had a connection in the last 7 days.<br> \n<br> \n<h4 class=\'headerBodyStyle\'>Recommended Action</h4><br> \nConsider taking a snapshot of the idle DB instance and then either stopping it or deleting it. Stopping the DB instance removes some of the costs for it, but does not remove storage costs. A stopped instance keeps all automated backups based upon the configured retention period. Stopping a DB instance usually incurs additional costs when compared to deleting the instance and then retaining only the final snapshot. See <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_StopInstance.html" an Amazon RDS DB Instance Temporarily</a> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html" target="_blank">Deleting a DB Instance with a Final Snapshot</a>.<br> \n<br> \n<h4 class=\'headerBodyStyle\'>Additional Resources</h4><br> \n<a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_CommonTasks.BackupRestore.html" target="_blank">Back Up and Restore</a>',
          trustedAdvisorCheckResult: {
            status: 'warning',
            checkId: 'Ti39halfu8',
            timestamp: '2022-12-27T18:37:45Z',
            flaggedResources: [
              {
                region: 'ap-southeast-1',
                status: 'warning',
                metadata: [
                  'ap-southeast-1',
                  'rds-postgre-test-01',
                  'No',
                  'db.t3.micro',
                  '20',
                  '14+',
                  '$20',
                ],
                resourceId: 'fGmCjjBxXu6WR-WXx1Db2kA-86S4bqfZW6-UillGAmY',
                isSuppressed: false,
              },
            ],
            resourcesSummary: {
              resourcesFlagged: 1,
              resourcesIgnored: 0,
              resourcesProcessed: 1,
              resourcesSuppressed: 0,
            },
            categorySpecificSummary: {
              costOptimizing: {
                estimatedMonthlySavings: 20.16,
                estimatedPercentMonthlySavings: 0,
              },
            },
          },
          trustedAdvisorCheckSummary: {
            status: 'warning',
            checkId: 'Ti39halfu8',
            timestamp: '2022-12-27T18:37:45Z',
            resourcesSummary: {
              resourcesFlagged: 1,
              resourcesIgnored: 0,
              resourcesProcessed: 1,
              resourcesSuppressed: 0,
            },
            hasFlaggedResources: true,
            categorySpecificSummary: {
              costOptimizing: {
                estimatedMonthlySavings: 20.16,
                estimatedPercentMonthlySavings: 0,
              },
            },
          },
        },
        title: 'Amazon RDS Idle DB Instances',
        state: 'ACTIVE',
        type: 'ACCOUNT',
      },
      {
        description: `Checks for Amazon Route 53 failover resource record sets that are misconfigured. When Amazon Route 53 health checks determine that the primary resource is unhealthy, Amazon Route 53 responds to queries with a secondary, backup resource record set. You must create correctly configured primary and secondary resource record sets for failover to work. Hosted zones created by AWS services won’t appear in your check results.
        <br/>
        <br/>
        <h4 class='headerBodyStyle'>Alert Criteria</h4><br/>
        Yellow: A primary failover resource record set does not have a corresponding secondary resource record set.<br/>
        Yellow: A secondary failover resource record set does not have a corresponding primary resource record set.<br/>
        Yellow: Primary and secondary resource record sets that have the same name are associated with the same health check.
        <br/><br/>
        <h4 class='headerBodyStyle'>Recommended Action</h4><br/>
        If a failover resource set is missing, create the corresponding resource record set; see <a href="http://docs.aws.amazon.com/Route53/latest/DeveloperGuide/creating-failover-rrsets.html" target="_blank">Creating Failover Resource Record Sets</a>.<br/>
        If your resource record sets are associated with the same health check, create separate health checks for each one; see <a href="http://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-deleting.html" target="_blank">Creating, Updating, and Deleting Health Checks</a>.
        <br/>
        <br/>
        <h4 class='headerBodyStyle'>Additional Information</h4><br/>
        <a href="http://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover.html" target="_blank">Amazon Route 53 Health Checks and DNS Failover</a>`,
        provider: 'AWS',
        recommendationCloudId: '[RANDOM_UUID]',
        priority: 'LOW',
        cloudState: 'UNKNOWN',
        action: '',
        category: 'FAULT_TOLERANCE',
        variant: {
          id: 'S45wrEXrLz',
          name: 'VPN Tunnel Redundancy',
          category: 'fault_tolerance',
          metadata: [
            'Region',
            'VPN ID',
            'VPC',
            'Virtual Private Gateway',
            'Customer Gateway',
            'Active Tunnels',
            'Status',
            'Reason',
          ],
          description:
            'Checks the number of tunnels that are active for each of your VPNs. A VPN should have two tunnels configured at all times to provide redundancy in case of outage or planned maintenance of the devices at the AWS endpoint. For some hardware, only one tunnel is active at a time (see the <a href="http://docs.aws.amazon.com/AmazonVPC/latest/NetworkAdminGuide/Welcome.html" target="_blank">Amazon Virtual Private Cloud Network Administrator Guide</a>). If a VPN has no active tunnels, charges for the VPN might still apply.<br>\n<br>\n<h4 class=\'headerBodyStyle\'>Alert Criteria</h4><br>\nYellow: A VPN has one active tunnel (this is normal for some hardware).<br>\nYellow: A VPN has no active tunnels.<br>\n<br>\n<h4 class=\'headerBodyStyle\'>Recommended Action</h4><br>\nBe sure that two tunnels are configured for your VPN connection, and that both are active if your hardware supports it. If you no longer need a VPN connection, you can delete it to avoid charges. For more information, see <a href="http://docs.aws.amazon.com/AmazonVPC/latest/NetworkAdminGuide/Introduction.html" target="_blank">Your Customer Gateway</a> or <a href="http://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_VPN.html#delete-vpn" target="_blank">Deleting a VPN connection</a>.<br>\n<br>\n<h4 class=\'headerBodyStyle\'>Additional Resources</h4><br>\n<a href="http://docs.aws.amazon.com/AmazonVPC/latest/NetworkAdminGuide/Welcome.html" target="_blank">Amazon Virtual Private Cloud Network Administrator Guide</a><br>\n<a href="http://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_VPN.html" target="_blank">Adding a Hardware Virtual Private Gateway to Your VPC</a>',
          trustedAdvisorCheckResult: {
            status: 'ok',
            checkId: 'S45wrEXrLz',
            timestamp: '2022-12-28T00:14:48Z',
            flaggedResources: [],
            resourcesSummary: {
              resourcesFlagged: 0,
              resourcesIgnored: 0,
              resourcesProcessed: 0,
              resourcesSuppressed: 0,
            },
            categorySpecificSummary: {},
          },
          trustedAdvisorCheckSummary: {
            status: 'ok',
            checkId: 'S45wrEXrLz',
            timestamp: '2022-12-28T00:14:48Z',
            resourcesSummary: {
              resourcesFlagged: 0,
              resourcesIgnored: 0,
              resourcesProcessed: 0,
              resourcesSuppressed: 0,
            },
            hasFlaggedResources: false,
            categorySpecificSummary: {},
          },
        },
        title: 'VPN Tunnel Redundancy',
        state: 'ACTIVE',
        type: 'ACCOUNT',
      },
      {
        description: `Checks for VPC-enabled Lambda functions that are vulnerable to service interruption in a single availability zone. It is recommended for VPC-enabled functions to be connected to multiple availability zones for high availability.<br/>
        <h4 class='headerBodyStyle'>Note:</h4> Results for this check are automatically refreshed several times daily, and refresh requests are not allowed. It might take a few hours for changes to appear.<br/>
        <br/>
        <h4 class='headerBodyStyle'>Alert Criteria</h4><br/>
        Yellow: A VPC-enabled Lambda function connected to subnets in a single Availability Zone.<br/>
        <br/>
        <h4 class='headerBodyStyle'>Recommended Action</h4><br/>
        When configuring functions for access to your VPC, choose subnets in multiple Availability Zones to ensure high availability.<br/>
        <br/>
        <h4 class='headerBodyStyle'>Additional Resources</h4><br/>
        <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html" target="blank">Configuring a Lambda function to access resources in a VPC</a><br/>
        <a href="https://docs.aws.amazon.com/lambda/latest/dg/security-resilience.html" target="blank">Resilience in AWS Lambda</a><br/>
        `,
        provider: 'AWS',
        recommendationCloudId: '[RANDOM_UUID]',
        priority: 'LOW',
        cloudState: 'UNKNOWN',
        action: '',
        category: 'FAULT_TOLERANCE',
        variant: {
          id: 'b73EEdD790',
          name: 'Amazon Route 53 Failover Resource Record Sets',
          category: 'fault_tolerance',
          metadata: [
            'Hosted Zone Name',
            'Hosted Zone ID',
            'Resource Record Set Name',
            'Resource Record Set Type',
            'Reason',
          ],
          description:
            'Checks for Amazon Route 53 failover resource record sets that are misconfigured. When Amazon Route 53 health checks determine that the primary resource is unhealthy, Amazon Route 53 responds to queries with a secondary, backup resource record set. You must create correctly configured primary and secondary resource record sets for failover to work. Hosted zones created by AWS services won’t appear in your check results.\n<br/>\n<br/>\n<h4 class=\'headerBodyStyle\'>Alert Criteria</h4><br/>\nYellow: A primary failover resource record set does not have a corresponding secondary resource record set.<br/>\nYellow: A secondary failover resource record set does not have a corresponding primary resource record set.<br/>\nYellow: Primary and secondary resource record sets that have the same name are associated with the same health check.\n<br/><br/>\n<h4 class=\'headerBodyStyle\'>Recommended Action</h4><br/>\nIf a failover resource set is missing, create the corresponding resource record set; see <a href="http://docs.aws.amazon.com/Route53/latest/DeveloperGuide/creating-failover-rrsets.html" target="_blank">Creating Failover Resource Record Sets</a>.<br/>\nIf your resource record sets are associated with the same health check, create separate health checks for each one; see <a href="http://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-deleting.html" target="_blank">Creating, Updating, and Deleting Health Checks</a>.\n<br/>\n<br/>\n<h4 class=\'headerBodyStyle\'>Additional Information</h4><br/>\n<a href="http://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover.html" target="_blank">Amazon Route 53 Health Checks and DNS Failover</a>',
          trustedAdvisorCheckResult: {
            status: 'ok',
            checkId: 'b73EEdD790',
            timestamp: '2022-12-21T07:38:53Z',
            flaggedResources: [],
            resourcesSummary: {
              resourcesFlagged: 0,
              resourcesIgnored: 0,
              resourcesProcessed: 0,
              resourcesSuppressed: 0,
            },
            categorySpecificSummary: {},
          },
          trustedAdvisorCheckSummary: {
            status: 'ok',
            checkId: 'b73EEdD790',
            timestamp: '2022-12-21T07:38:53Z',
            resourcesSummary: {
              resourcesFlagged: 0,
              resourcesIgnored: 0,
              resourcesProcessed: 0,
              resourcesSuppressed: 0,
            },
            hasFlaggedResources: false,
            categorySpecificSummary: {},
          },
        },
        title: 'Amazon Route 53 Failover Resource Record Sets',
        state: 'ACTIVE',
        type: 'ACCOUNT',
      },
      {
        description: `Checks the SSL certificates for CloudFront alternate domain names in the IAM certificate store and alerts you if the certificate is expired, will soon expire, uses outdated encryption, or is not configured correctly for the distribution. When a custom certificate for an alternate domain name expires, browsers that display your CloudFront content might show a warning message about the security of your website. Certificates that are encrypted by using the SHA-1 hashing algorithm are being deprecated by web browsers such as Chrome and Firefox.  If a certificate doesn't contain any domain names that match either Origin Domain Name or the domain name in the Host header of viewer requests, CloudFront returns an HTTP status code 502 (bad gateway) to the user. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/SecureConnections.html#CNAMEsAndHTTPS" target="_blank">Using Alternate Domain Names and HTTPS</a>.<br>
        <br>
        <h4 class='headerBodyStyle'>Alert Criteria</h4><br>
        Red: A custom SSL certificate is expired.<br>
        Yellow: A custom SSL certificate expires in the next seven days.<br>
        Yellow: A custom SSL certificate was encrypted by using the SHA-1 hashing algorithm.<br>
        Yellow: One or more of the alternate domain names in the distribution don't appear either in the Common Name field or the Subject Alternative Names field of the custom SSL certificate.<br>
        <br>
        <h4 class='headerBodyStyle'>Recommended Action</h4><br>
        Renew an expired certificate or a certificate that is about to expire.<br>
        Replace a certificate that was encrypted by using the SHA-1 hashing algorithm with a certificate that is encrypted by using the SHA-256 hashing algorithm.<br>
        Replace the certificate with a certificate that contains the applicable values in the Common Name or Subject Alternative Domain Names fields.<br>
        <br>
        <h4 class='headerBodyStyle'>Additional Resources</h4><br>
        <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/SecureConnections.html" target="_blank">Using an HTTPS Connection to Access Your Objects</a>`,
        provider: 'AWS',
        recommendationCloudId: '[RANDOM_UUID]',
        priority: 'MEDIUM',
        cloudState: 'UNKOWN',
        action: '',
        category: 'SECURITY',
        variant: {
          id: 'N425c450f2',
          name: 'CloudFront Custom SSL Certificates in the IAM Certificate Store',
          category: 'security',
          metadata: [
            'Status',
            'Distribution ID',
            'Distribution Domain Name',
            'Certificate Name',
            'Reason',
          ],
          description:
            'Checks the SSL certificates for CloudFront alternate domain names in the IAM certificate store and alerts you if the certificate is expired, will soon expire, uses outdated encryption, or is not configured correctly for the distribution. When a custom certificate for an alternate domain name expires, browsers that display your CloudFront content might show a warning message about the security of your website. Certificates that are encrypted by using the SHA-1 hashing algorithm are being deprecated by web browsers such as Chrome and Firefox.  If a certificate doesn\'t contain any domain names that match either Origin Domain Name or the domain name in the Host header of viewer requests, CloudFront returns an HTTP status code 502 (bad gateway) to the user. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/SecureConnections.html#CNAMEsAndHTTPS" target="_blank">Using Alternate Domain Names and HTTPS</a>.<br>\n<br>\n<h4 class=\'headerBodyStyle\'>Alert Criteria</h4><br>\nRed: A custom SSL certificate is expired.<br>\nYellow: A custom SSL certificate expires in the next seven days.<br>\nYellow: A custom SSL certificate was encrypted by using the SHA-1 hashing algorithm.<br>\nYellow: One or more of the alternate domain names in the distribution don\'t appear either in the Common Name field or the Subject Alternative Names field of the custom SSL certificate.<br>\n<br>\n<h4 class=\'headerBodyStyle\'>Recommended Action</h4><br>\nRenew an expired certificate or a certificate that is about to expire.<br>\nReplace a certificate that was encrypted by using the SHA-1 hashing algorithm with a certificate that is encrypted by using the SHA-256 hashing algorithm.<br>\nReplace the certificate with a certificate that contains the applicable values in the Common Name or Subject Alternative Domain Names fields.<br>\n<br>\n<h4 class=\'headerBodyStyle\'>Additional Resources</h4><br>\n<a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/SecureConnections.html" target="_blank">Using an HTTPS Connection to Access Your Objects</a>',
          trustedAdvisorCheckResult: {
            status: 'ok',
            checkId: 'N425c450f2',
            timestamp: '2022-12-27T14:40:16Z',
            flaggedResources: [],
            resourcesSummary: {
              resourcesFlagged: 0,
              resourcesIgnored: 0,
              resourcesProcessed: 0,
              resourcesSuppressed: 0,
            },
            categorySpecificSummary: {},
          },
          trustedAdvisorCheckSummary: {
            status: 'ok',
            checkId: 'N425c450f2',
            timestamp: '2022-12-27T14:40:16Z',
            resourcesSummary: {
              resourcesFlagged: 0,
              resourcesIgnored: 0,
              resourcesProcessed: 0,
              resourcesSuppressed: 0,
            },
            hasFlaggedResources: false,
            categorySpecificSummary: {},
          },
        },
        title:
          'CloudFront Custom SSL Certificates in the IAM Certificate Store',
        state: 'ACTIVE',
        type: 'ACCOUNT',
      },
      {
        description: `Checks Amazon CloudFront distributions for alternate domain names (CNAMES) that have incorrectly configured DNS settings. If a CloudFront distribution includes alternate domain names, the DNS configuration for the domains must route DNS queries to that distribution.<br/>
        <br/>
        Note: This check assumes Amazon Route 53 DNS and Amazon CloudFront distribution are configured in the same AWS account. As such the Alert list may include resources otherwise working as expected due to DNS setting outsides of this AWS account.<br/>
        <br/>
        <h4 class='headerBodyStyle'>Alert Criteria</h4><br/>
        Yellow: A CloudFront distribution includes alternate domain names, but the DNS configuration is not correctly set up with a CNAME record or an Amazon Route 53 alias resource record.<br/>
        Yellow: A CloudFront distribution includes alternate domain names, but Trusted Advisor could not evaluate the DNS configuration because there were too many redirects.<br/>
        Yellow: A CloudFront distribution includes alternate domain names, but Trusted Advisor could not evaluate the DNS configuration for some other reason, most likely because of a timeout.
        <br/><br/>
        <h4 class='headerBodyStyle'>Recommended Action</h4><br/>
        Update the DNS configuration to route DNS queries to the CloudFront distribution; see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/CNAMEs.html" target="_blank">Using Alternate Domain Names (CNAMEs)</a>. If you're using Amazon Route 53 as your DNS service, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-to-cloudfront-distribution.html" target="_blank">Routing Traffic to an Amazon CloudFront Web Distribution by Using Your Domain Name</a>. If the check timed out, try refreshing the check.<br/>
        <br/>
        <h4 class='headerBodyStyle'>Additional Resources</h4><br/>
        <a target="_blank" href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html">Amazon CloudFront Developer Guide</a>`,
        provider: 'AWS',
        recommendationCloudId: '[RANDOM_UUID]',
        priority: 'LOW',
        cloudState: 'UNKOWN',
        action: '',
        category: 'PERFORMANCE',
        variant: {
          id: 'N420c450f2',
          name: 'CloudFront Alternate Domain Names',
          category: 'performance',
          metadata: [
            'Status',
            'Distribution ID',
            'Distribution Domain Name',
            'Alternate Domain Name',
            'Reason',
          ],
          description:
            'Checks Amazon CloudFront distributions for alternate domain names (CNAMES) that have incorrectly configured DNS settings. If a CloudFront distribution includes alternate domain names, the DNS configuration for the domains must route DNS queries to that distribution.<br/>\n<br/>\nNote: This check assumes Amazon Route 53 DNS and Amazon CloudFront distribution are configured in the same AWS account. As such the Alert list may include resources otherwise working as expected due to DNS setting outsides of this AWS account.<br/>\n<br/>\n<h4 class=\'headerBodyStyle\'>Alert Criteria</h4><br/>\nYellow: A CloudFront distribution includes alternate domain names, but the DNS configuration is not correctly set up with a CNAME record or an Amazon Route 53 alias resource record.<br/>\nYellow: A CloudFront distribution includes alternate domain names, but Trusted Advisor could not evaluate the DNS configuration because there were too many redirects.<br/>\nYellow: A CloudFront distribution includes alternate domain names, but Trusted Advisor could not evaluate the DNS configuration for some other reason, most likely because of a timeout.\n<br/><br/>\n<h4 class=\'headerBodyStyle\'>Recommended Action</h4><br/>\nUpdate the DNS configuration to route DNS queries to the CloudFront distribution; see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/CNAMEs.html" target="_blank">Using Alternate Domain Names (CNAMEs)</a>. If you\'re using Amazon Route 53 as your DNS service, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-to-cloudfront-distribution.html" target="_blank">Routing Traffic to an Amazon CloudFront Web Distribution by Using Your Domain Name</a>. If the check timed out, try refreshing the check.<br/>\n<br/>\n<h4 class=\'headerBodyStyle\'>Additional Resources</h4><br/>\n<a target="_blank" href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html">Amazon CloudFront Developer Guide</a>',
          trustedAdvisorCheckResult: {
            status: 'ok',
            checkId: 'N420c450f2',
            timestamp: '2022-12-28T10:46:01Z',
            flaggedResources: [],
            resourcesSummary: {
              resourcesFlagged: 0,
              resourcesIgnored: 0,
              resourcesProcessed: 0,
              resourcesSuppressed: 0,
            },
            categorySpecificSummary: {},
          },
          trustedAdvisorCheckSummary: {
            status: 'ok',
            checkId: 'N420c450f2',
            timestamp: '2022-12-28T10:46:01Z',
            resourcesSummary: {
              resourcesFlagged: 0,
              resourcesIgnored: 0,
              resourcesProcessed: 0,
              resourcesSuppressed: 0,
            },
            hasFlaggedResources: false,
            categorySpecificSummary: {},
          },
        },
        title: 'CloudFront Alternate Domain Names',
        state: 'ACTIVE',
        type: 'ACCOUNT',
      },
      {
        description: `Checks the Amazon Elastic Block Storage (Amazon EBS) volumes that were running at any time during the lookback period. This check alerts you if any EBS volumes were under-provisioned for your workloads. Consistent high utilization can indicate optimized, steady performance, but can also indicate that an application does not have enough resources.<br/>
        <br/>
        <h4 class='headerBodyStyle'>Source</h4><br/>
        AWS Compute Optimizer<br/>
        <br/>
        <h4 class='headerBodyStyle'>Alert Criteria</h4><br/>
        Yellow: An EBS Volume that was under-provisioned during the lookback period. To determine if a volume is under-provisioned, we consider all default CloudWatch metrics (including IOPS and throughput). The algorithm used to identify under-provisioned EBS volumes follows AWS best practices. The algorithm is updated when a new pattern has been identified.<br/>
        <br/>
        <h4 class='headerBodyStyle'>Recommended Action</h4><br/>
        Consider upsizing volumes that have high utilization.<br/>
        <br/>
        <h4 class='headerBodyStyle'>Additional Resources</h4><br/>
        For more information about this recommendation, see the <a href="https://docs.aws.amazon.com/console/awssupport/trusted-advisor/compute-optimizer" target="blank">Trusted Advisor documentation</a>.
        `,
        provider: 'AWS',
        recommendationCloudId: '[RANDOM_UUID]',
        priority: 'LOW',
        cloudState: 'UNKOWN',
        action: '',
        category: 'PERFORMANCE',
        variant: {
          id: 'COr6dfpM04',
          name: 'Amazon EBS under-provisioned volumes',
          category: 'performance',
          metadata: [
            'Status',
            'Region/AZ',
            'Volume ID',
            'Volume Type',
            'Volume Size(GB)',
            'Volume Baseline IOPS',
            'Volume Burst IOPS',
            'Volume Baseline Throughput',
            'Volume Burst Throughput',
            'Recommended Volume Type',
            'Recommended Volume Size(GB)',
            'Recommended Volume Baseline IOPS',
            'Recommended Volume Burst IOPS',
            'Recommended Volume Baseline Throughput',
            'Recommended Volume Burst Throughput',
            'Lookback Period (days)',
            'Performance Risk',
            'Last Updated Time',
          ],
          description:
            "Checks the Amazon Elastic Block Storage (Amazon EBS) volumes that were running at any time during the lookback period. This check alerts you if any EBS volumes were under-provisioned for your workloads. Consistent high utilization can indicate optimized, steady performance, but can also indicate that an application does not have enough resources.<br/>\n<br/>\n<h4 class='headerBodyStyle'>Source</h4><br/>\nAWS Compute Optimizer<br/>\n<br/>\n<h4 class='headerBodyStyle'>Alert Criteria</h4><br/>\nYellow: An EBS Volume that was under-provisioned during the lookback period. To determine if a volume is under-provisioned, we consider all default CloudWatch metrics (including IOPS and throughput). The algorithm used to identify under-provisioned EBS volumes follows AWS best practices. The algorithm is updated when a new pattern has been identified.<br/>\n<br/>\n<h4 class='headerBodyStyle'>Recommended Action</h4><br/>\nConsider upsizing volumes that have high utilization.<br/>\n<br/>\n<h4 class='headerBodyStyle'>Additional Resources</h4><br/>\nFor more information about this recommendation, see the <a href=\"https://docs.aws.amazon.com/console/awssupport/trusted-advisor/compute-optimizer\" target=\"blank\">Trusted Advisor documentation</a>.\n",
          trustedAdvisorCheckResult: {
            status: 'ok',
            checkId: 'COr6dfpM04',
            timestamp: '2022-12-29T07:27:03Z',
            flaggedResources: [],
            resourcesSummary: {
              resourcesFlagged: 0,
              resourcesIgnored: 0,
              resourcesProcessed: 0,
              resourcesSuppressed: 0,
            },
            categorySpecificSummary: {},
          },
          trustedAdvisorCheckSummary: {
            status: 'ok',
            checkId: 'COr6dfpM04',
            timestamp: '2022-12-29T07:31:13Z',
            resourcesSummary: {
              resourcesFlagged: 0,
              resourcesIgnored: 0,
              resourcesProcessed: 0,
              resourcesSuppressed: 0,
            },
            hasFlaggedResources: false,
            categorySpecificSummary: {},
          },
        },
        title: 'Amazon EBS under-provisioned volumes',
        state: 'ACTIVE',
        type: 'ACCOUNT',
      },
    ],
  },
  GCP: {
    [ResourceTypeEnum.IDLE_VM_RECOMMENDER]: [
      {
        description: 'Save cost by stopping Idle VM [CLOUD_ID].',
        provider: 'GCP',
        recommendationCloudId: '[CLOUD_ID]',
        priority: 'MEDIUM',
        potentialSaving: '[SAVING_COST]',
        currencyUnit: 'USD',
        cloudState: 'ACTIVE',
        action: 'Stop',
        category: 'COST',
        variant: {
          etag: '"3ca628fd11bf9fcc"',
          name: 'projects/176519024527/locations/asia-southeast1-a/recommenders/google.compute.instance.IdleResourceRecommender/recommendations/a00dabb3-ffe2-4c18-b493-3e76c5b6937f',
          content: {
            overview: {
              location: 'asia-southeast1-a',
              resource:
                '//compute.googleapis.com/projects/ts-engineering-337304/zones/asia-southeast1-a/instances/nhiennha-ce-gcp-v091fjpb',
              resourceName: 'nhiennha-ce-gcp-v091fjpb',
              recommendedAction: 'Stop',
            },
            operationGroups: [
              {
                operations: [
                  {
                    path: '/status',
                    value: 'RUNNING',
                    action: 'test',
                    resource:
                      '//compute.googleapis.com/projects/ts-engineering-337304/zones/asia-southeast1-a/instances/nhiennha-ce-gcp-v091fjpb',
                    resourceType: 'compute.googleapis.com/Instance',
                  },
                  {
                    path: '/status',
                    value: 'TERMINATED',
                    action: 'replace',
                    resource:
                      '//compute.googleapis.com/projects/ts-engineering-337304/zones/asia-southeast1-a/instances/nhiennha-ce-gcp-v091fjpb',
                    resourceType: 'compute.googleapis.com/Instance',
                  },
                ],
              },
            ],
          },
          priority: 'P4',
          stateInfo: { state: 'ACTIVE' },
          description:
            "Save cost by stopping Idle VM 'nhiennha-ce-gcp-v091fjpb'.",
          primaryImpact: {
            category: 'COST',
            costProjection: {
              cost: { nanos: -539068566, units: '-15', currencyCode: 'USD' },
              duration: '2592000s',
            },
          },
          lastRefreshTime: '2022-12-27T08:03:09Z',
          associatedInsights: [
            {
              insight:
                'projects/176519024527/locations/asia-southeast1-a/insightTypes/google.compute.instance.CpuUsageInsight/insights/5a1145cd-ca6f-4149-a6af-de5474fe9bb2',
            },
            {
              insight:
                'projects/176519024527/locations/asia-southeast1-a/insightTypes/google.compute.instance.NetworkThroughputInsight/insights/899ac584-4ca5-4dcd-bff1-4afde17693b6',
            },
            {
              insight:
                'projects/176519024527/locations/asia-southeast1-a/insightTypes/google.compute.instance.NetworkThroughputInsight/insights/ffae8c43-a194-40cb-8397-122678a0789b',
            },
          ],
          recommenderSubtype: 'STOP_VM',
        },
        state: 'ACTIVE',
        regionId: '',
        title: 'Save cost by stopping Idle VM [CLOUD_ID].',
        type: 'ASSET',
      },
    ],
    [ResourceTypeEnum.IDLE_IP_ADDRESS_RECOMMENDER]: [
      {
        description: 'Save cost by deleting idle IP address [CLOUD_ID].',
        provider: 'GCP',
        recommendationCloudId: '[CLOUD_ID]',
        priority: 'MEDIUM',
        potentialSaving: '[SAVING_COST]',
        currencyUnit: 'USD',
        cloudState: 'ACTIVE',
        action: 'Delete',
        category: 'COST',
        variant: {
          etag: '"1c6e264bd390e3ff"',
          name: 'projects/176519024527/locations/asia-southeast1/recommenders/google.compute.address.IdleResourceRecommender/recommendations/ae8b5906-da2c-49a5-be6a-3964542d7fa6',
          content: {
            overview: {
              location: 'asia-southeast1',
              resource:
                '//compute.googleapis.com/projects/ts-engineering-337304/regions/asia-southeast1/addresses/tanvt2-jwbtj7vk',
              resourceName: 'tanvt2-jwbtj7vk',
              recommendedAction: 'Delete',
            },
            operationGroups: [
              {
                operations: [
                  {
                    path: '/',
                    action: 'remove',
                    resource:
                      '//compute.googleapis.com/projects/ts-engineering-337304/regions/asia-southeast1/addresses/tanvt2-jwbtj7vk',
                    resourceType: 'compute.googleapis.com/Address',
                  },
                ],
              },
            ],
          },
          priority: 'P4',
          stateInfo: { state: 'ACTIVE' },
          description:
            "Save cost by deleting idle IP address 'tanvt2-jwbtj7vk'.",
          primaryImpact: {
            category: 'COST',
            costProjection: {
              cost: { nanos: -920000000, units: '-7', currencyCode: 'USD' },
              duration: '2592000s',
            },
          },
          lastRefreshTime: '2022-12-27T08:00:00.884172Z',
          associatedInsights: [
            {
              insight:
                'projects/176519024527/locations/asia-southeast1/insightTypes/google.compute.address.IdleResourceInsight/insights/f7f9a806-6695-490a-8fcf-a5448a079b74',
            },
          ],
          recommenderSubtype: 'DELETE_ADDRESS',
        },
        state: 'ACTIVE',
        regionId: '',
        title: 'Save cost by stopping Idle VM [CLOUD_ID].',
        type: 'ASSET',
      },
    ],
    [ResourceTypeEnum.IDLE_PD_RECOMMENDER]: [
      {
        description: 'Save cost by deleting idle persistent disk [CLOUD_ID].',
        provider: 'GCP',
        recommendationCloudId: '[CLOUD_ID]',
        priority: 'MEDIUM',
        potentialSaving: '[SAVING_COST]',
        currencyUnit: 'USD',
        cloudState: 'ACTIVE',
        action: 'Delete',
        category: 'COST',
        variant: {
          etag: '"aa04610cda38b4cd"',
          name: 'projects/176519024527/locations/us-west4-b/recommenders/google.compute.disk.IdleResourceRecommender/recommendations/5fe68cfd-412c-4a8e-a33c-c3b9a0deb58b',
          content: {
            overview: {
              location: 'us-west4-b',
              resource:
                '//compute.googleapis.com/projects/ts-engineering-337304/zones/us-west4-b/disks/ducvm3-volume-jvepnmvh',
              resourceName: 'ducvm3-volume-jvepnmvh',
              recommendedAction: 'Delete',
            },
            operationGroups: [
              {
                operations: [
                  {
                    path: '/',
                    action: 'remove',
                    resource:
                      '//compute.googleapis.com/projects/ts-engineering-337304/zones/us-west4-b/disks/ducvm3-volume-jvepnmvh',
                    resourceType: 'compute.googleapis.com/Disk',
                  },
                ],
              },
            ],
          },
          priority: 'P4',
          stateInfo: { state: 'ACTIVE' },
          description:
            "Save cost by deleting idle persistent disk 'ducvm3-volume-jvepnmvh'.",
          primaryImpact: {
            category: 'COST',
            costProjection: {
              cost: { nanos: -425806451, currencyCode: 'USD' },
              duration: '2592000s',
            },
          },
          lastRefreshTime: '2022-12-27T08:00:00Z',
          associatedInsights: [
            {
              insight:
                'projects/176519024527/locations/us-west4-b/insightTypes/google.compute.disk.IdleResourceInsight/insights/cedbab56-dc6c-4b41-b05a-784d42616608',
            },
          ],
          recommenderSubtype: 'DELETE_DISK',
        },
        state: 'ACTIVE',
        regionId: '',
        title: 'Save cost by deleting idle persistent disk [CLOUD_ID].',
        type: 'ASSET',
      },
      {
        description:
          'Save cost by snapshotting and then deleting idle persistent disk [CLOUD_ID].',
        provider: 'GCP',
        recommendationCloudId: '[CLOUD_ID]',
        priority: 'MEDIUM',
        potentialSaving: '[SAVING_COST]',
        currencyUnit: 'USD',
        cloudState: 'ACTIVE',
        action: 'Snapshot and delete',
        category: 'COST',
        variant: {
          etag: '"d0d73dd07f8e6d7b"',
          name: 'projects/176519024527/locations/asia-southeast1-a/recommenders/google.compute.disk.IdleResourceRecommender/recommendations/6a2bcc07-790c-41cd-8d2f-c0f1cfc900fc',
          content: {
            overview: {
              location: 'asia-southeast1-a',
              resource:
                '//compute.googleapis.com/projects/ts-engineering-337304/zones/asia-southeast1-a/disks/quannlm-volume',
              resourceName: 'quannlm-volume',
              recommendedAction: 'Snapshot and delete',
            },
            operationGroups: [
              {
                operations: [
                  {
                    path: '/',
                    value: {
                      name: '$snapshot-name',
                      source_disk:
                        'projects/ts-engineering-337304/zones/asia-southeast1-a/disks/quannlm-volume',
                      storage_locations: ['asia-southeast1-a'],
                    },
                    action: 'add',
                    resource:
                      '//compute.googleapis.com/projects/ts-engineering-337304/global/snapshots/$snapshot-name',
                    resourceType: 'compute.googleapis.com/Snapshot',
                  },
                  {
                    path: '/',
                    action: 'remove',
                    resource:
                      '//compute.googleapis.com/projects/ts-engineering-337304/zones/asia-southeast1-a/disks/quannlm-volume',
                    resourceType: 'compute.googleapis.com/Disk',
                  },
                ],
              },
            ],
          },
          priority: 'P4',
          stateInfo: { state: 'ACTIVE' },
          description:
            "Save cost by snapshotting and then deleting idle persistent disk 'quannlm-volume'.",
          primaryImpact: {
            category: 'COST',
            costProjection: {
              cost: { nanos: -725806452, currencyCode: 'USD' },
              duration: '2592000s',
            },
          },
          lastRefreshTime: '2022-12-28T08:00:00Z',
          associatedInsights: [
            {
              insight:
                'projects/176519024527/locations/asia-southeast1-a/insightTypes/google.compute.disk.IdleResourceInsight/insights/c5c63c39-ed48-4664-92ce-6a3a36595fec',
            },
          ],
          recommenderSubtype: 'SNAPSHOT_AND_DELETE_DISK',
        },
        state: 'ACTIVE',
        regionId: '',
        title:
          'Save cost by snapshotting and then deleting idle persistent disk [CLOUD_ID].',
        type: 'ASSET',
      },
    ],
    [ResourceTypeEnum.RIGHTSIZING_RECOMMENDER]: [
      {
        description:
          'Improve performance by changing machine type from f1-micro to g1-small.',
        provider: 'GCP',
        recommendationCloudId: '[CLOUD_ID]',
        priority: 'MEDIUM',
        potentialSaving: '[SAVING_COST]',
        currencyUnit: 'USD',
        cloudState: 'ACTIVE',
        action: 'Change machine type',
        category: 'PERFORMANCE',
        variant: {
          etag: '"d4e02ffcc6fac808"',
          name: 'projects/176519024527/locations/asia-southeast1-a/recommenders/google.compute.instance.MachineTypeRecommender/recommendations/0edbdcf6-0471-4a7b-a56d-044123081722',
          content: {
            overview: {
              location: 'asia-southeast1-a',
              resource:
                '//compute.googleapis.com/projects/ts-engineering-337304/zones/asia-southeast1-a/instances/thanhnl-ce-gcp-p23ifp34',
              resourceName: 'thanhnl-ce-gcp-p23ifp34',
              recommendedAction: 'Change machine type',
              currentMachineType: {
                name: 'f1-micro',
                memoryMb: 614,
                guestCpus: 1,
                memoryBytes: 643825664,
                cpuMilliVcores: 1000,
              },
              recommendedMachineType: {
                name: 'g1-small',
                memoryMb: 1740,
                guestCpus: 1,
                memoryBytes: 1824522240,
                cpuMilliVcores: 1000,
              },
            },
            operationGroups: [
              {
                operations: [
                  {
                    path: '/machineType',
                    action: 'test',
                    resource:
                      '//compute.googleapis.com/projects/ts-engineering-337304/zones/asia-southeast1-a/instances/thanhnl-ce-gcp-p23ifp34',
                    resourceType: 'compute.googleapis.com/Instance',
                    valueMatcher: {
                      matchesPattern:
                        '.*zones/asia-southeast1-a/machineTypes/f1-micro',
                    },
                  },
                  {
                    path: '/machineType',
                    value: 'zones/asia-southeast1-a/machineTypes/g1-small',
                    action: 'replace',
                    resource:
                      '//compute.googleapis.com/projects/ts-engineering-337304/zones/asia-southeast1-a/instances/thanhnl-ce-gcp-p23ifp34',
                    resourceType: 'compute.googleapis.com/Instance',
                  },
                ],
              },
            ],
          },
          priority: 'P4',
          stateInfo: { state: 'ACTIVE' },
          description:
            'Improve performance by changing machine type from f1-micro to g1-small.',
          primaryImpact: { category: 'PERFORMANCE' },
          lastRefreshTime: '2022-12-27T08:08:08Z',
          additionalImpact: [
            {
              category: 'COST',
              costProjection: {
                cost: { nanos: 6627143, units: '11', currencyCode: 'USD' },
                duration: '2592000s',
              },
            },
          ],
          associatedInsights: [
            {
              insight:
                'projects/176519024527/locations/asia-southeast1-a/insightTypes/google.compute.instance.CpuUsagePredictionInsight/insights/dfcdbfda-95ad-4567-93b5-e1d3fcd4b9e9',
            },
            {
              insight:
                'projects/176519024527/locations/asia-southeast1-a/insightTypes/google.compute.instance.MemoryUsagePredictionInsight/insights/edb34041-6bb9-41a4-a13e-7f614d7e4e7b',
            },
            {
              insight:
                'projects/176519024527/locations/asia-southeast1-a/insightTypes/google.compute.instance.CpuUsageInsight/insights/c87a352a-4897-4a72-848b-499e36e151a8',
            },
          ],
          recommenderSubtype: 'CHANGE_MACHINE_TYPE',
        },
        state: 'ACTIVE',
        regionId: '',
        title:
          'Improve performance by changing machine type from f1-micro to g1-small.',
        type: 'ASSET',
      },
    ],
  },
  AZURE: {
    [ResourceTypeEnum.IDLE_PD_RECOMMENDER]: [
      {
        description:
          'You have disks which have not been attached to a VM for more than 30 days. Please evaluate if you still need the disk.',
        provider: 'AZURE',
        recommendationCloudId: '[CLOUD_ID]',
        priority: 'MEDIUM',
        potentialSaving: '[SAVING_COST]',
        currencyUnit: 'USD',
        cloudState: 'ACTIVE',
        action: 'Change machine type',
        category: 'PERFORMANCE',
        variant: {
          id: '/subscriptions/4cc4c1ea-6058-4f7b-8ac0-8747e07d966b/resourceGroups/CLOUDVERSE/providers/Microsoft.Compute/disks/cloudverse-detach-1/providers/Microsoft.Advisor/recommendations/fb1a69ad-026d-be93-49f7-d3c95aea2827',
          name: 'fb1a69ad-026d-be93-49f7-d3c95aea2827',
          type: 'Microsoft.Advisor/recommendations',
          impact: 'Medium',
          category: 'Cost',
          cloudState: 'DISMISSED',
          lastUpdated: '2022-12-24T10:31:51.219Z',
          impactedField: 'Microsoft.Compute/disks',
          impactedValue: 'cloudverse-detach-1',
          suppressionIds: ['21b15e72-22e6-0ecf-6bfd-dc0f47cf5a28'],
          resourceMetadata: {
            resourceId:
              '/subscriptions/4cc4c1ea-6058-4f7b-8ac0-8747e07d966b/resourceGroups/CLOUDVERSE/providers/Microsoft.Compute/disks/cloudverse-detach-1',
          },
          shortDescription: {
            problem:
              'You have disks which have not been attached to a VM for more than 30 days. Please evaluate if you still need the disk.',
            solution:
              'You have disks which have not been attached to a VM for more than 30 days. Please evaluate if you still need the disk.',
          },
          extendedProperties: {
            _skuToken: 'ManagedDiskP1',
            _meterIdToken: '23666cf1-d984-46f8-b26c-78748b254be3',
          },
          recommendationTypeId: '48eda464-1485-4dcf-a674-d0905df5054a',
        },
        state: 'ACTIVE',
        regionId: '',
        title:
          'You have disks which have not been attached to a VM for more than 30 days. Please evaluate if you still need the disk.',
        type: 'ASSET',
      },
    ],
  },
}
