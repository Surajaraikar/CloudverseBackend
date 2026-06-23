import { CloudProvider, IntegrationMethod } from '@prisma/client'
import { CreateIntegrationInput } from '../../../src/modules/integrations/dto/create-integration.input'

const INTEGRATION_ADMIN_METHOD = {
  AWS: {
    name: 'AWS Provider Account 1',
    provider: CloudProvider.AWS,
    integrationMethod: IntegrationMethod.ADMIN_IDENTITY,
  },
  GCP: {
    name: 'GCP Provider Account 1',
    provider: CloudProvider.GCP,
    variant: {
      projectId: 'cloudverse-project1',
      billingAccountId: '013AEE-E62DF5-4BD407',
      datasetName: 'cloudverse_project1_bigquery_dataset',
    },
    integrationMethod: IntegrationMethod.ADMIN_IDENTITY,
  },
  DO: {
    name: 'DO Provider Account 1',
    provider: CloudProvider.DO,
    integrationMethod: IntegrationMethod.ADMIN_IDENTITY,
  },
}

const INTEGRATION_USER_METHOD = {
  AWS: {
    name: 'AWS Provider Account 2',
    provider: CloudProvider.AWS,
    integrationMethod: IntegrationMethod.USER_IDENTITY,
    credentials: {
      accessKeyId: 'AKIA4KXBHCXZBSEHJCXT',
      secretAccessKey: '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',
    },
  },
  GCP: {
    name: 'GCP Provider Account 2',
    provider: CloudProvider.GCP,
    variant: {
      projectId: 'cloudverse-project1',
      billingAccountId: '013AEE-E62DF5-4BD407',
      datasetName: 'cloudverse_project1_bigquery_dataset',
    },
    integrationMethod: IntegrationMethod.USER_IDENTITY,
    credentials: {
      client_email: 'mcp-dev-team@cloudverse-project1.iam.gserviceaccount.com',
      private_key:
        'LS0tLS1CRUdJTiBQUklWQVRFIEtFWS0tLS0tXG5NSUlFdmdJQkFEQU5CZ2txaGtpRzl3MEJBUUVGQUFTQ0JLZ3dnZ1NrQWdFQUFvSUJBUURINWNKWE1UUmZVK2xhXG5TQXZCZnpTUEZBNHRINFlORzl3MEIyQnMwaFM0TXlCYUpWRUgvR1NmczMveC9XVnVBOWtSdGtXaVVkS0lCMlc5XG5Rc1d0S0RhNzhrdGVObFgrdENFK3YrK29objJzMlA3Wm5yT1VsRGRpdzNqQVMzb3VFbnpsaUNKb0V1d0hTTGM2XG5IWUYyRTdkMWFGQTU3dmdmYmt4YTNaTzRzeUZEZ0xXMXRveTZKU0V3ODlPNU03VU9JZDZ5ZGQyN2dOTkpuTDl6XG5xaFJsQlFqRW9ISmZPSFhXV3JxUSs1bFZZSHVBL2Q1c2Zxa1dSN3JmNGVrclpyRThsQjdmZUozNWFST2lFazRNXG5rMEptLzFyeHo5VFpYUERYeG5TK1F3dDNlTSt0N1N3U2R4M0xsYTZEQmZsbStTVTdsS295RkU1SlZzNWIrU0Q3XG5hbHFYK1dCVEFnTUJBQUVDZ2dFQU9jU3MzcHpTS1ZCcktoT1REaWJRVGg3Nkg5RXg0THp4N0xsTEJQZkxWQlkyXG5YY2JWL1l4VG1oRjZRcms3cEVrSlpNUjdxRGFrTkhxS3pPQ3NsdWQ5dGVBR0p1Sm1CTGNTdW5zbWE5bitITU1UXG5GMW4xUk5WMmtoeXlXMFFVdVpiUE1GZ2d0Vm51aXdaWktUcllySUp6TE1OcUYrdjNHY0k2MzdHVUhMYnJ3SUZBXG52a1FjVGJqTXNQYkxpU3l5T2tGVzVjTnJpdmV4ajdoNXpyaDc4ZlQwaS9BRUx1THJ2bjZIL3BVZi8ranR2S1FYXG40eFY0V2tqTHJMYXFaSnVjTjd4Y0lzc1NTRUc4dHRjN0ZJVFBYNEhVaUlPQ2ZVT3RCVVV2d1JTMks0bDRKVitPXG5lYXloaVN5WlZ0Z05QUkRzdWNXL1Q4YWgwTXB1N083eDhTaXQ4dWxvVFFLQmdRRDhDcVRSelpmbnBVMllKclBQXG5jeGhEUWRqakoxNnZPZnlxdy9Hdmh6d2hEVWhsUG1UcFB0R0hqbE40VDcwZzdUd2NyZGlsR3VUZVk3dEMzS2x6XG5zcXFLSXZudVQvQnk0U1VTZW8zZys4a0FvWFpzbEpUMW5FZzdobHl0VTdESFE3N3ZBV3psRjVJVC9lMndQdG5GXG5sS2VLZ1F3Y0tLTmF6c3QwOG5IQ2E5c1l2d0tCZ1FETENYY2NoaGZ2UVFmTDRreVljakJucGpCdmRaTmJSeXY2XG5nSG16Z2VmOG53by9WS1hvZ0FOYlY3NHY2cjlmTzVVeTFIcmRRTXlmbVVnYjNaYzJvL2k4SitBc3JqVmpyeHNLXG52T1FMQWtRR1A2dEZjK0RDckNIREZCMWtFN2NCanFIcXJkTmpXQ1ZWbXd3by83U1JPbzVwTld3ZDhRbWpTWitpXG5HVTNzamxicGJRS0JnUUNheENKdlhuSy80TWFqL21mOW8rd3JLSno0NTIwQjVuYWJtWlNvTnorYUFDRUxZbVB1XG53ZzlCMFFpNllTUit1bzVtQWU1OWUrVThGanVnRkFYTnNORjkzM3BmZHlEc09ncGNyWHEvdzN5cThYclpzK2RBXG5ab1lJWHpvN2lKK056TERLN0xJa2Z2UEphT3p5ZzdXUDJQZUVXamZJZHIvUWZCbDlKMzdwWnZkejJ3S0JnUURIXG5ndXFQbGRqSkdwN2RvdWJmV2oza2EvTG1ZNlBFS3dDMUxDL3F5N2s1ak5KVi93ajBtVzR6QU5wN1hYSmwwemU5XG45ZnN4bE80OTJqSjRaMXVpcnFmSnhHbE5ubllLR1ZRNlRmak1OSkxCalNqd20zaDk4d1ZPRzJMeUowbEtkMnoyXG5IWTg5N0t6ckhPdHJFakhPRDd0RytON2Y0UzQyVFM5VzZ3U2VjaFJIVlFLQmdIRmZaWmFDNHRwK0F3UHkxVitvXG5hWm1VUWVVZm00ZzBid253NVZtMXdQczhQSlhxRDhIMEI2Ujl2T3IrdVp2bU0vLzF6dHkwU1VnbDdtRGFmeEZiXG5DWmpkNERIc3dLb04zaEwyTkFNOFZoMUFFWnh0bFdLQXUyb3VEYnM0bkFleDdwTkVwb0hsR1lnZ25YQlVZQjdaXG42b0tPM2srL09OVHJzazdGUzJNendMN2Jcbi0tLS0tRU5EIFBSSVZBVEUgS0VZLS0tLS1cbg==',
    },
  },
  DO: {
    name: 'DO Provider Account 2',
    provider: CloudProvider.DO,
    integrationMethod: IntegrationMethod.USER_IDENTITY,
    credentials: {
      accessToken:
        'dop_v1_aa9d8ea15748125a8dca3d7a76809912660b56d9b0c8e45920fe060005a9915a',
      type: 'PERSONAL',
    },
  },
}

export namespace IntegrationFaker {
  export const getOne = (
    provider: CloudProvider,
    methodType: IntegrationMethod,
  ): CreateIntegrationInput => {
    switch (methodType) {
      case IntegrationMethod.ADMIN_IDENTITY:
        return INTEGRATION_ADMIN_METHOD[provider]

      case IntegrationMethod.USER_IDENTITY:
        return INTEGRATION_USER_METHOD[provider]

      default:
        return INTEGRATION_ADMIN_METHOD[provider]
    }
  }
}
