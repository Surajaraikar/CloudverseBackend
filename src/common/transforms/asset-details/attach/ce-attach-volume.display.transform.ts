import { Volume } from '@aws-sdk/client-ec2'
import { google } from '@google-cloud/compute/build/protos/protos'

import { DoCeVolumeInterface } from '@common/interfaces/do/do-volume.interface'
import { InstanceAttachDiskInterface } from '@common/interfaces/resource-data.interface'
import { TccCeVolumeInterface } from '@common/interfaces/tencent/tcc-ce-volume.interface'
import { DescribeDisksResponseBodyDisksDisk } from '@alicloud/ecs20140526'
import IAttachedDisk = google.cloud.compute.v1.IAttachedDisk

function GcpCeAttachVolumeDisplayTransform(
  attachDisk: IAttachedDisk,
): InstanceAttachDiskInterface {
  const { kind, boot, mode, type, index, deviceName, diskSizeGb } = attachDisk
  return {
    boot,
    kind,
    mode,
    type,
    index,
    deviceName,
    size: Number(diskSizeGb),
    unit: 'GB',
  }
}

function AwsCeAttachVolumeDisplayTransform(
  id: number,
  deviceName: string,
  volume: Volume,
): InstanceAttachDiskInterface {
  const { Size, VolumeType } = volume
  return {
    id,
    type: VolumeType,
    deviceName,
    size: Number(Size),
    unit: 'GB',
  }
}

function DoCeAttachVolumeDisplayTransform(
  volume: DoCeVolumeInterface,
): InstanceAttachDiskInterface {
  const { size_gigabytes } = volume
  return {
    size: Number(size_gigabytes),
    unit: 'GB',
  }
}

function AzureCeAttachVolumeDisplayTransform(
  id: number,
  volume: any,
): InstanceAttachDiskInterface {
  return {
    id,
    deviceName: volume?.name,
    mode: volume?.caching,
    type: volume?.managedDisk?.storageAccountType,
    index: volume?.index,
    size: volume?.diskSizeGB,
    boot: volume?.bootable,
    unit: 'GB',
  }
}

function TccCeAttachVolumeDisplayTransform(
  id: number,
  volume: TccCeVolumeInterface,
): InstanceAttachDiskInterface {
  return {
    id,
    boot: volume.DiskUsage === 'SYSTEM_DISK',
    kind: volume.DiskUsage,
    type: volume.DiskType,
    deviceName: volume.DiskName,
    size: volume.DiskSize,
    unit: 'GB',
  }
}

function HuaweiCeAttachVolumeDisplayTransform(
  volume: any,
): InstanceAttachDiskInterface {
  return {
    type: volume?.volume_type,
    index: volume?.index,
    size: volume?.size,
    unit: 'GB',
  }
}

function AlcCeAttachVolumeDisplayTransform(
  volume: DescribeDisksResponseBodyDisksDisk,
): InstanceAttachDiskInterface {
  const { type, device, size } = volume
  return {
    type: type,
    deviceName: device,
    size: Number(size),
    unit: 'GB',
  }
}

export {
  GcpCeAttachVolumeDisplayTransform,
  AwsCeAttachVolumeDisplayTransform,
  DoCeAttachVolumeDisplayTransform,
  AzureCeAttachVolumeDisplayTransform,
  TccCeAttachVolumeDisplayTransform,
  HuaweiCeAttachVolumeDisplayTransform,
  AlcCeAttachVolumeDisplayTransform,
}
