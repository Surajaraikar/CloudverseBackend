import {
  AZURE_PAYMENT_TYPE_MAP,
  AZURE_TIER_MAP,
} from '@common/constants/cloud-price.constant'
import { v4 as uuid } from 'uuid'

/** Safely parse a float value, returning null for non-numeric strings (e.g., 'N/A', '\\N', enum values) */
function safeFloat(val: any): number | null {
  if (val == null || val === '' || val === '\\N') return null
  const parsed = parseFloat(val)
  return isNaN(parsed) ? null : parsed
}

/** Safely parse an int value, returning null for non-numeric strings */
function safeInt(val: any): number | null {
  if (val == null || val === '' || val === '\\N') return null
  const parsed = parseInt(val, 10)
  return isNaN(parsed) ? null : parsed
}

namespace CloudPriceUtils {
  export const mapAwsEc2PriceData = (data) => {
    return {
      id: uuid(),
      instanceType: data.InstanceType,
      partition: data.Partition,
      region: data.Region,
      tenancy: data.Tenancy,
      operatingSystem: data.OperatingSystem,
      preInstalledSoftware: data.PreInstalledSoftware,
      bringYourOwnLicense: data.BringYourOwnLicense === 'true',
      onDemandHour: safeFloat(data.OnDemandHour),
      reserved: {
        '1yr': {
          standard: {
            noUpfront: safeFloat(data.Reserved1yrStandardNoUpfrontHour),
            partialUpfront: {
              hour: safeFloat(data.Reserved1yrStandardPartialUpfrontHour),
              quantity: safeInt(data.Reserved1yrStandardPartialUpfrontQuantity),
              effectiveHour: safeFloat(
                data.Reserved1yrStandardPartialUpfrontEffectiveHour,
              ),
            },
            allUpfront: {
              quantity: safeInt(data.Reserved1yrStandardAllUpfrontQuantity),
              effectiveHour: safeFloat(
                data.Reserved1yrStandardAllUpfrontEffectiveHour,
              ),
            },
          },
          convertible: {
            noUpfront: safeFloat(data.Reserved1yrConvertibleNoUpfrontHour),
            partialUpfront: {
              hour: safeFloat(data.Reserved1yrConvertiblePartialUpfrontHour),
              quantity: safeInt(
                data.Reserved1yrConvertiblePartialUpfrontQuantity,
              ),
              effectiveHour: safeFloat(
                data.Reserved1yrConvertiblePartialUpfrontEffectiveHour,
              ),
            },
            allUpfront: {
              quantity: safeInt(data.Reserved1yrConvertibleAllUpfrontQuantity),
              effectiveHour: safeFloat(
                data.Reserved1yrConvertibleAllUpfrontEffectiveHour,
              ),
            },
          },
        },
        '3yr': {
          standard: {
            noUpfront: safeFloat(data.Reserved3yrStandardNoUpfrontHour),
            partialUpfront: {
              hour: safeFloat(data.Reserved3yrStandardPartialUpfrontHour),
              quantity: safeInt(data.Reserved3yrStandardPartialUpfrontQuantity),
              effectiveHour: safeFloat(
                data.Reserved3yrStandardPartialUpfrontEffectiveHour,
              ),
            },
            allUpfront: {
              quantity: safeInt(data.Reserved3yrStandardAllUpfrontQuantity),
              effectiveHour: safeFloat(
                data.Reserved3yrStandardAllUpfrontEffectiveHour,
              ),
            },
          },
          convertible: {
            noUpfront: safeFloat(data.Reserved3yrConvertibleNoUpfrontHour),
            partialUpfront: {
              hour: safeFloat(data.Reserved3yrConvertiblePartialUpfrontHour),
              quantity: safeInt(
                data.Reserved3yrConvertiblePartialUpfrontQuantity,
              ),
              effectiveHour: safeFloat(
                data.Reserved3yrConvertiblePartialUpfrontEffectiveHour,
              ),
            },
            allUpfront: {
              quantity: safeInt(data.Reserved3yrConvertibleAllUpfrontQuantity),
              effectiveHour: safeFloat(
                data.Reserved3yrConvertibleAllUpfrontEffectiveHour,
              ),
            },
          },
        },
      },
      savings: {
        compute: {
          '1yr': {
            noUpfront: safeFloat(data.SavingsCompute1yrNoUpfront),
            partialUpfront: safeFloat(data.SavingsCompute1yrPartialUpfront),
            allUpfront: safeFloat(data.SavingsCompute1yrAllUpfront),
          },
          '3yr': {
            noUpfront: safeFloat(data.SavingsCompute3yrNoUpfront),
            partialUpfront: safeFloat(data.SavingsCompute3yrPartialUpfront),
            allUpfront: safeFloat(data.SavingsCompute3yrAllUpfront),
          },
        },
        instance: {
          '1yr': {
            noUpfront: safeFloat(data.SavingsInstance1yrNoUpfront),
            partialUpfront: safeFloat(data.SavingsInstance1yrPartialUpfront),
            allUpfront: safeFloat(data.SavingsInstance1yrAllUpfront),
          },
          '3yr': {
            noUpfront: safeFloat(data.SavingsInstance3yrNoUpfront),
            partialUpfront: safeFloat(data.SavingsInstance3yrPartialUpfront),
            allUpfront: safeFloat(data.SavingsInstance3yrAllUpfront),
          },
        },
      },
      spotMinPrice: safeFloat(data.SpotMinPrice),
      spotMaxPrice: safeFloat(data.SpotMaxPrice),
      spotAvgPrice: safeFloat(data.SpotAvgPrice),
      bestOnDemandHourPriceDiff: safeFloat(data.BestOnDemandHourPriceDiff),
      bestOnDemandHourPrice: safeFloat(data.BestOnDemandHourPrice),
      bestOnDemandHourPriceRegion: data.BestOnDemandHourPriceRegion,
      bestOnDemandHourPriceRegions: Array.isArray(
        data.BestOnDemandHourPriceRegions,
      )
        ? data.BestOnDemandHourPriceRegions
        : JSON.parse(data.BestOnDemandHourPriceRegions.replace(/'/g, '"')),
      createdDateTime: new Date(data.CreatedDateTime),
    }
  }

  export const mapAwsEc2TypeData = (data) => {
    const parseArray = (str): any => {
      if (!str) return []

      return Array.isArray(str) ? str : JSON.parse(str.replace(/'/g, '"'))
    }

    const parseBoolean = (str): boolean => str === 'true'

    const parseNull = (value): any => (value === '\\N' ? null : value)

    return {
      id: uuid(),
      instanceType: data.InstanceType || null,
      instanceFamily: data.InstanceFamily || null,
      instanceFamilyName: data.InstanceFamilyName || null,
      instanceFamilyBaseName: data.InstanceFamilyBaseName || null,
      partition: parseArray(data.Partition),
      regions: parseArray(data.Regions),
      freeTierEligible: parseBoolean(data.FreeTierEligible),
      sizeFactor: safeFloat(data.SizeFactor),
      bareMetal: parseBoolean(data.BareMetal),
      dedicatedHostsSupport: parseBoolean(data.DedicatedHostsSupport),
      burstablePerformanceSupport: parseBoolean(
        data.BurstablePerformanceSupport,
      ),
      operatingSystem: parseArray(data.OperatingSystem),
      preInstalledSoftware: parseArray(data.PreInstalledSoftware),
      bringYourOwnLicense: parseArray(data.BringYourOwnLicense),
      tenancy: parseArray(data.Tenancy),
      usageClass: parseArray(data.UsageClass),
      placementGroupStrategy: parseArray(data.PlacementGroupStrategy),
      rootDeviceType: parseArray(data.RootDeviceType),
      bootMode: parseArray(data.BootMode),
      virtualizationType: parseArray(data.VirtualizationType),
      hypervisor: data.Hypervisor || null,
      hibernationSupport: parseBoolean(data.HibernationSupport),
      autoRecoverySupport: parseBoolean(data.AutoRecoverySupport),
      familySizes: parseArray(data.FamilySizes),
      familySiblingSizes: parseArray(data.FamilySiblingSizes),
      instanceGenerations: parseArray(data.InstanceGenerations),
      hasNewerGeneration: parseBoolean(data.HasNewerGeneration),
      similarInstances: parseArray(data.SimilarInstances),
      sageMakerInstances: parseArray(data.SageMakerInstances),
      rdsInstances: parseArray(data.RDSInstances),
      documentDBInstances: parseArray(data.DocumentDBInstances),
      neptuneInstances: parseArray(data.NeptuneInstances),
      openSearchInstances: parseArray(data.OpenSearchInstances),
      elastiCacheInstances: parseArray(data.ElastiCacheInstances),
      memorySizeInMB: safeInt(data.MemorySizeInMB),
      ec2ComputeUnits: safeInt(data.EC2ComputeUnits),
      processor: data.Processor || null,
      processorVCPUCount: safeInt(data.ProcessorVCPUCount),
      processorClockSpeed: safeFloat(data.ProcessorClockSpeed),
      processorArchitectureBase: data.ProcessorArchitectureBase || null,
      processorArchitecture: parseArray(data.ProcessorArchitecture),
      processorFeature: parseArray(data.ProcessorFeature),
      processorSustainedClockSpeedInGHz: safeFloat(
        data.ProcessorSustainedClockSpeedInGHz,
      ),
      processorDefaultCores: safeInt(data.ProcessorDefaultCores),
      processorDefaultThreadsPerCore: safeInt(
        data.ProcessorDefaultThreadsPerCore,
      ),
      processorIntelTurboAvailable: parseBoolean(
        data.ProcessorIntelTurboAvailable,
      ),
      processorIntelAVXAvailable: parseBoolean(data.ProcessorIntelAVXAvailable),
      processorIntelAVX2Available: parseBoolean(
        data.ProcessorIntelAVX2Available,
      ),
      instanceStorageSupport: parseBoolean(data.InstanceStorageSupport),
      instanceStorage: data.InstanceStorage || null,
      instanceStorageTotalSizeInGB: safeInt(data.InstanceStorageTotalSizeInGB),
      instanceStorageDiskSizeInGB: safeInt(data.InstanceStorageDiskSizeInGB),
      instanceStorageDiskCount: safeInt(data.InstanceStorageDiskCount),
      instanceStorageDiskType: data.InstanceStorageDiskType || null,
      instanceStorageNVMeSupport: parseBoolean(data.InstanceStorageNVMeSupport),
      instanceStorageEncryptionSupport: parseBoolean(
        data.InstanceStorageEncryptionSupport,
      ),
      ebsOptimizedSupport: data.EBSOptimizedSupport || null,
      ebsEncryptionSupport: data.EBSEncryptionSupport || null,
      ebsNVMeSupport: data.EBSNVMeSupport || null,
      ebsDedicatedThroughput: safeFloat(data.EBSDedicatedThroughput),
      ebsDedicatedThroughputUpTo: parseBoolean(data.EBSDedicatedThroughputUpTo),
      ebsOptimizedBaselineBandwidthInMbps: safeFloat(
        data.EBSOptimizedBaselineBandwidthInMbps,
      ),
      ebsOptimizedBaselineThroughputInMbps: safeFloat(
        data.EBSOptimizedBaselineThroughputInMbps,
      ),
      ebsOptimizedBaselineIOPS: safeFloat(data.EBSOptimizedBaselineIOPS),
      ebsOptimizedMaxBandwidthInMbps: safeFloat(
        data.EBSOptimizedMaxBandwidthInMbps,
      ),
      ebsOptimizedMaxThroughputInMbps: safeFloat(
        data.EBSOptimizedMaxThroughputInMbps,
      ),
      ebsOptimizedMaxIOPS: safeFloat(data.EBSOptimizedMaxIOPS),
      networkingPerformance: data.NetworkingPerformance || null,
      networkingEnhancedSupport: parseBoolean(data.NetworkingEnhancedSupport),
      networkingVPCSupport: parseBoolean(data.NetworkingVPCSupport),
      networkingMaxInterfaces: safeInt(data.NetworkingMaxInterfaces),
      networkingMaxCards: safeInt(data.NetworkingMaxCards),
      networkingIPv4AddressPerInterface: safeInt(
        data.NetworkingIPv4AddressPerInterface,
      ),
      networkingIPv6AddressPerInterface: safeInt(
        data.NetworkingIPv6AddressPerInterface,
      ),
      networkingIPv6Support: parseBoolean(data.NetworkingIPv6Support),
      networkingENASupport: parseBoolean(data.NetworkingENASupport),
      networkingEFASupport: parseBoolean(data.NetworkingEFASupport),
      networkingEFAMaxInterfaces: safeInt(data.NetworkingEFAMaxInterfaces),
      networkingEncryptionInTransitSupport: parseBoolean(
        data.NetworkingEncryptionInTransitSupport,
      ),
      networkingENASRDSupport: parseBoolean(data.NetworkingENASRDSupport),
      networkingClassicRegion: parseArray(data.NetworkingClassicRegion),
      hasGPU: parseBoolean(data.HasGPU),
      gpuCount: safeInt(data.GPUCount),
      gpuName: parseNull(data.GPUName),
      gpuManufacturer: parseNull(data.GPUManufacturer),
      gpuMemoryInMB: safeInt(data.GPUMemoryInMB),
      gpuTotalMemoryInMB: safeInt(data.GPUTotalMemoryInMB),
      acceleratorMemoryInMB: safeInt(data.AcceleratorMemoryInMB),
      hasInferenceAccelerator: parseBoolean(data.HasInferenceAccelerator),
      inferenceAcceleratorName: parseNull(data.InferenceAcceleratorName),
      inferenceAcceleratorCount: safeInt(data.InferenceAcceleratorCount),
      inferenceAcceleratorManufacturer: parseNull(
        data.InferenceAcceleratorManufacturer,
      ),
      hasFPGA: parseBoolean(data.HasFPGA),
      fpgaName: parseNull(data.FPGAName),
      fpgaManufacturer: parseNull(data.FPGAManufacturer),
      fpgaCount: safeInt(data.FPGACount),
      fpgaMemoryInMB: safeInt(data.FPGAMemoryInMB),
      fpgaTotalMemoryInMB: safeInt(data.FPGATotalMemoryInMB),
      createdDateTime: new Date(),
    }
  }

  export const mapAwsRdsPriceData = (data) => {
    return {
      id: uuid(),
      instanceType: data.InstanceType || null,
      partition: data.Partition || null,
      region: data.Region || null,
      outpost: data.Outpost === 'true',
      databaseEngine: data.DatabaseEngine || null,
      databaseEdition: data.DatabaseEdition || null,
      custom: data.Custom === 'true',
      licenseModel: data.LicenseModel || null,
      deploymentOption: data.DeploymentOption || null,
      auroraIOOptimized: data.AuroraIOOptimized === 'true',
      engineMediaType: data.EngineMediaType || null,
      reserved: {
        '1yr': {
          standard: {
            noUpfront: safeFloat(data.Reserved1yrStandardNoUpfrontHour),
            partialUpfront: {
              hour: safeFloat(data.Reserved1yrStandardPartialUpfrontHour),
              quantity: safeFloat(
                data.Reserved1yrStandardPartialUpfrontQuantity,
              ),
              effectiveHour: safeFloat(
                data.Reserved1yrStandardPartialUpfrontEffectiveHour,
              ),
            },
            allUpfront: {
              quantity: safeFloat(data.Reserved1yrStandardAllUpfrontQuantity),
              effectiveHour: safeFloat(
                data.Reserved1yrStandardAllUpfrontEffectiveHour,
              ),
            },
          },
        },
        '3yr': {
          standard: {
            noUpfront: safeFloat(data.Reserved3yrStandardNoUpfrontHour),
            partialUpfront: {
              hour: safeFloat(data.Reserved3yrStandardPartialUpfrontHour),
              quantity: safeFloat(
                data.Reserved3yrStandardPartialUpfrontQuantity,
              ),
              effectiveHour: safeFloat(
                data.Reserved3yrStandardPartialUpfrontEffectiveHour,
              ),
            },
            allUpfront: {
              quantity: safeFloat(data.Reserved3yrStandardAllUpfrontQuantity),
              effectiveHour: safeFloat(
                data.Reserved3yrStandardAllUpfrontEffectiveHour,
              ),
            },
          },
        },
      },
      onDemandHour: safeFloat(data.OnDemandHour),
      bestOnDemandHourPriceDiff: safeFloat(data.BestOnDemandHourPriceDiff),
      bestOnDemandHourPrice: safeFloat(data.BestOnDemandHourPrice),
      bestOnDemandHourPriceRegion: data.BestOnDemandHourPriceRegion || null,
      bestOnDemandHourPriceRegions: Array.isArray(
        data.BestOnDemandHourPriceRegions,
      )
        ? data.BestOnDemandHourPriceRegions
        : JSON.parse(data.BestOnDemandHourPriceRegions.replace(/'/g, '"')),
      createdDateTime: new Date(data.CreatedDateTime),
    }
  }

  export const mapAwsRdsTypeData = (data) => {
    const parseArray = (str): any => {
      if (!str) return []
      return Array.isArray(str) ? str : JSON.parse(str.replace(/'/g, '"'))
    }

    const parseBoolean = (str): boolean => str === 'true'

    return {
      id: uuid(),
      instanceType: data.InstanceType || null,
      baseInstanceType: data.BaseInstanceType || null,
      instanceFamily: data.InstanceFamily || null,
      instanceFamilyName: data.InstanceFamilyName || null,
      instanceFamilyBaseName: data.InstanceFamilyBaseName || null,
      partition: parseArray(data.Partition),
      regions: parseArray(data.Regions),
      burstablePerformanceSupport: parseBoolean(
        data.BurstablePerformanceSupport,
      ),
      rootDeviceType: parseArray(data.RootDeviceType),
      bootMode: parseArray(data.BootMode),
      virtualizationType: parseArray(data.VirtualizationType),
      hypervisor: data.Hypervisor || null,
      familySizes: parseArray(data.FamilySizes),
      familySiblingSizes: parseArray(data.FamilySiblingSizes),
      instanceGenerations: parseArray(data.InstanceGenerations),
      hasNewerGeneration: parseBoolean(data.HasNewerGeneration),
      memorySizeInMB: safeInt(data.MemorySizeInMB),
      processor: data.Processor || null,
      processorVCPUCount: safeInt(data.ProcessorVCPUCount),
      processorClockSpeed: safeFloat(data.ProcessorClockSpeed),
      processorArchitectureBase: data.ProcessorArchitectureBase || null,
      processorArchitecture: parseArray(data.ProcessorArchitecture),
      processorFeature: parseArray(data.ProcessorFeature),
      processorSustainedClockSpeedInGHz: safeFloat(
        data.ProcessorSustainedClockSpeedInGHz,
      ),
      processorDefaultCores: safeInt(data.ProcessorDefaultCores),
      processorDefaultThreadsPerCore: safeInt(
        data.ProcessorDefaultThreadsPerCore,
      ),
      instanceStorageSupport: parseBoolean(data.InstanceStorageSupport),
      instanceStorageTotalSizeInGB: safeInt(data.InstanceStorageTotalSizeInGB),
      instanceStorageDiskSizeInGB: safeInt(data.InstanceStorageDiskSizeInGB),
      instanceStorageDiskCount: safeInt(data.InstanceStorageDiskCount),
      instanceStorageDiskType: data.InstanceStorageDiskType || null,
      instanceStorageNVMeSupport: parseBoolean(data.InstanceStorageNVMeSupport),
      instanceStorageEncryptionSupport: parseBoolean(
        data.InstanceStorageEncryptionSupport,
      ),
      ebsOptimizedSupport: parseBoolean(data.EBSOptimizedSupport),
      ebsEncryptionSupport: parseBoolean(data.EBSEncryptionSupport),
      ebsNVMeSupport: parseBoolean(data.EBSNVMeSupport),
      ebsDedicatedThroughput: parseBoolean(data.EBSDedicatedThroughput),
      ebsDedicatedThroughputUpTo: safeFloat(data.EBSDedicatedThroughputUpTo),
      ebsOptimizedBaselineBandwidthInMbps: safeFloat(
        data.EBSOptimizedBaselineBandwidthInMbps,
      ),
      ebsOptimizedBaselineThroughputInMbps: safeFloat(
        data.EBSOptimizedBaselineThroughputInMbps,
      ),
      ebsOptimizedBaselineIOPS: safeFloat(data.EBSOptimizedBaselineIOPS),
      ebsOptimizedMaxBandwidthInMbps: safeFloat(
        data.EBSOptimizedMaxBandwidthInMbps,
      ),
      ebsOptimizedMaxThroughputInMbps: safeFloat(
        data.EBSOptimizedMaxThroughputInMbps,
      ),
      ebsOptimizedMaxIOPS: safeFloat(data.EBSOptimizedMaxIOPS),
      networkingPerformance: data.NetworkingPerformance || null,
      networkingEnhancedSupport: parseBoolean(data.NetworkingEnhancedSupport),
      networkingMaxInterfaces: safeInt(data.NetworkingMaxInterfaces),
      networkingMaxCards: safeInt(data.NetworkingMaxCards),
      networkingIPv4AddressPerInterface: safeInt(
        data.NetworkingIPv4AddressPerInterface,
      ),
      networkingIPv6AddressPerInterface: safeInt(
        data.NetworkingIPv6AddressPerInterface,
      ),
      networkingIPv6Support: parseBoolean(data.NetworkingIPv6Support),
      networkingENASupport: parseBoolean(data.NetworkingENASupport),
      networkingEFASupport: parseBoolean(data.NetworkingEFASupport),
      networkingEFAMaxInterfaces: safeInt(data.NetworkingEFAMaxInterfaces),
      networkingEncryptionInTransitSupport: parseBoolean(
        data.NetworkingEncryptionInTransitSupport,
      ),
      networkingENASRDSupport: parseBoolean(data.NetworkingENASRDSupport),
      createdDateTime: new Date(),
    }
  }

  export const mapAzureVmPriceData = (data) => {
    return {
      id: uuid(),
      vmName: data.name,
      regionId: data.regionId,
      regionName: data.regionName,
      tier: AZURE_TIER_MAP[data.tier],
      paymentType: AZURE_PAYMENT_TYPE_MAP[data.paymentType],
      linuxPrice: safeFloat(data.linuxPrice),
      windowsPrice: safeFloat(data.windowsPrice),
      pricePerMemoryLinux: safeFloat(data.pricePerMemoryLinux),
      pricePerMemoryWindows: safeFloat(data.pricePerMemoryWindows),
      pricePerCoreLinux: safeFloat(data.pricePerCoreLinux),
      pricePerCoreWindows: safeFloat(data.pricePerCoreWindows),
      bestPriceRegion: data.bestPriceRegion,
      bestSecondPriceRegion: data.bestSecondPriceRegion,
      createdDateTime: new Date(data.modifiedDate),
    }
  }

  export const mapAzureVmTypeData = (data) => {
    return {
      id: uuid(),
      vmName: data.name,
      cpuDesc: data.CPUdesc,
      cpuArchitecture: data.CpuArchitecture,
      numaNodes: safeInt(data.NUMAnodes) ?? 0,
      perfScore: safeFloat(data.PerfScore) ?? 0,
      hyperVGen: data.HyperVGen,
      maxNetInter: safeInt(data.MaxNetInter) ?? 0,
      rdmaEnabled: data.RDMAEnabled === 'true',
      acceleratedNet: data.AcceleratedNet === 'true',
      combinedIOPS: safeInt(data.CombinedIOPS) ?? 0,
      uncachedDiskIOPS: safeInt(data.UncachedDiskIOPS) ?? 0,
      combinedWriteBSecond: safeInt(data.CombinedWriteBSecond) ?? 0,
      combinedReadBSecond: safeInt(data.CombinedReadBSecond) ?? 0,
      acus: safeInt(data.ACUs) ?? 0,
      gpus: safeInt(data.GPUs) ?? 0,
      canonicalName: data.canonicalname,
      numberOfCores: safeInt(data.numberOfCores) ?? 0,
      osDiskSizeInMB: safeInt(data.osDiskSizeInMB) ?? 0,
      resourceDiskSizeInMB: safeInt(data.resourceDiskSizeInMB) ?? 0,
      memoryInMB: safeInt(data.memoryInMB) ?? 0,
      maxDataDiskCount: safeInt(data.maxDataDiskCount) ?? 0,
      supportPremiumDisk: data.supportPremiumDisk === 'true',
      modifiedDate: new Date(data.modifiedDate),
      createdDateTime: new Date(),
    }
  }

  export const mapGcpComputeTypeData = (data) => {
    return {
      id: uuid(),
      instanceType: data.InstanceType,
      instanceFamilyName: data.InstanceFamilyName,
      description: data.Description,
      instanceFamily: data.InstanceFamily,
      regions: Array.isArray(data.Regions)
        ? data.Regions
        : JSON.parse(data.Regions.replace(/'/g, '"')),
      processor: data.Processor,
      processorArchitecture: data.ProcessorArchitecture,
      processorVCPUType: data.ProcessorVCPUType,
      processorVCPUCount: safeInt(data.ProcessorVCPUCount),
      processorIsSharedCPU: data.ProcessorIsSharedCPU === 'true',
      memorySizeInMB: safeInt(data.MemorySizeInMB) ?? 0,
      hasGPU: data.HasGPU === 'true',
      gpuCount: safeInt(data.GPUCount) ?? 0,
      gpuType: data.GPUType || null,
      extendedMemory: data.ExtendedMemory === 'true',
      soleTenancy: data.SoleTenancy === 'true',
      nestedVirtualization: data.NestedVirtualization === 'true',
      customVMShapes: data.CustomVMShapes === 'true',
      confidentialCompute: data.ConfidentialCompute === 'true',
      maximumPersistentDisks: safeInt(data.MaximumPersistentDisks) ?? 0,
      maximumPersistentDisksSizeGB: safeInt(data.MaximumPersistentDisksSizeGB),
      diskInterfaceType: Array.isArray(data.DiskInterfaceType)
        ? data.DiskInterfaceType
        : JSON.parse(data.DiskInterfaceType.replace(/'/g, '"')),
      localSSD: data.LocalSSD === 'true',
      maxLocalSSDGB: safeInt(data.MaxLocalSSDGB) ?? 0,
      standardPDs: Array.isArray(data.StandardPDs)
        ? data.StandardPDs
        : JSON.parse(data.StandardPDs.replace(/'/g, '"')),
      balancedPDs: Array.isArray(data.BalancedPDs)
        ? data.BalancedPDs
        : JSON.parse(data.BalancedPDs.replace(/'/g, '"')),
      ssdPDs: Array.isArray(data.SSDPDs)
        ? data.SSDPDs
        : JSON.parse(data.SSDPDs.replace(/'/g, '"')),
      extremePDs: data.ExtremePDs === 'true',
      hyperdiskExtreme: data.HyperdiskExtreme === 'true',
      hyperdiskThroughput: data.HyperdiskThroughput === 'true',
      networkInterfaces: Array.isArray(data.NetworkInterfaces)
        ? data.NetworkInterfaces
        : JSON.parse(data.NetworkInterfaces.replace(/'/g, '"')),
      sustainedDiscounts: data.SustainedDiscounts === 'true',
      committedDiscounts: Array.isArray(data.CommittedDiscounts)
        ? data.CommittedDiscounts
        : JSON.parse(data.CommittedDiscounts.replace(/'/g, '"')),
      spotDiscounts: data.SpotDiscounts === 'true',
      sustainedDiscounts25: safeFloat(data.SustainedDiscounts25) ?? 0,
      sustainedDiscounts50: safeFloat(data.SustainedDiscounts50) ?? 0,
      sustainedDiscounts75: safeFloat(data.SustainedDiscounts75) ?? 0,
      sustainedDiscounts100: safeFloat(data.SustainedDiscounts100) ?? 0,
      coremarkScore: safeInt(data.CoremarkScore),
      similarInstances: Array.isArray(data.SimilarInstances)
        ? data.SimilarInstances
        : JSON.parse(data.SimilarInstances.replace(/'/g, '"')),
      createdDateTime: new Date(),
    }
  }

  export const mapGcpComputePriceData = (data) => {
    return {
      id: uuid(),
      instanceType: data.InstanceType,
      region: data.Region,
      operatingSystem: data.OSandSoftware,
      priceOnDemand: safeFloat(data.PriceOnDemand),
      priceCommit1Yr: safeFloat(data.PriceCommit1Yr),
      priceCommit3Yr: safeFloat(data.PriceCommit3Yr),
      priceSpot: safeFloat(data.PriceSpot),
      bestOnDemandHourPrice: safeFloat(data.BestOnDemandHourPrice),
      bestOnDemandHourPriceDiff: safeFloat(data.BestOnDemandHourPriceDiff),
      bestOnDemandHourPriceRegion: data.BestOnDemandHourPriceRegion,
      bestOnDemandHourPriceRegions: Array.isArray(
        data.BestOnDemandHourPriceRegions,
      )
        ? data.BestOnDemandHourPriceRegions
        : JSON.parse(data.BestOnDemandHourPriceRegions.replace(/'/g, '"')),
      createdDateTime: new Date(data.CreatedDateTime),
    }
  }
}

export default CloudPriceUtils
