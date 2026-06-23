import { v4 as uuid } from 'uuid'
import { ResourceTypeEnum } from '../../src/common/enums/resource-types.enum'
import { regionMappings } from '../../src/common/constants/data-region-mapping-seed.constant'
import AwsKmsUtils from '../../src/utils/aws.kms.utils'

export const DEMO_ORG_ID = +process.env.DEMO_ORG_ID
export const DEMO_ADMIN_ID = +process.env.DEMO_ADMIN_ID
export const DEMO_SEED_ASSETS = 100
export const DEMO_GENERATE_TIME = +process.env.DEMO_GENERATE_TIME
export const RESOURCE_NAME = {
  [ResourceTypeEnum.CE_INSTANCE]: 'i',
  [ResourceTypeEnum.CE_IMAGE]: 'image',
  [ResourceTypeEnum.CE_NETWORK]: 'n',
  [ResourceTypeEnum.CE_HOST]: 'h',
  [ResourceTypeEnum.CE_RESERVED_INSTANCE]: 'ri',
  [ResourceTypeEnum.CE_SNAPSHOT]: 'ns',
  [ResourceTypeEnum.CE_SECURITY_GROUP]: 'sg',
  [ResourceTypeEnum.CE_ELASTIC_IP]: 'eip',
  [ResourceTypeEnum.CE_NETWORK_INTERFACE]: 'ni',
  [ResourceTypeEnum.CE_LOAD_BALANCER]: 'lb',
  [ResourceTypeEnum.CE_LOAD_BALANCER_APPLICATION]: 'lba',
  [ResourceTypeEnum.CE_LOAD_BALANCER_NETWORK]: 'lbn',
  [ResourceTypeEnum.STORAGE_OBJECT]: 'so',
  [ResourceTypeEnum.DB_RDS]: 'db-rds',
  [ResourceTypeEnum.DB_RDS_INSTANCE]: 'db-rds-i',
  [ResourceTypeEnum.CE_VOLUME]: 'v',
  [ResourceTypeEnum.CE_SPOT_INSTANCE]: 'si',
  [ResourceTypeEnum.CE_SUBNET]: 'sn',
  [ResourceTypeEnum.CE_GLOBAL_ADDRESS]: 'ga',
  [ResourceTypeEnum.CE_FIREWALL]: 'fw',
  [ResourceTypeEnum.CE_BACKEND]: 'be',
  [ResourceTypeEnum.CE_LOAD_BALANCER_ELASTIC_IP]: 'lb-eip',
  [ResourceTypeEnum.BIGQUERY_DATASET]: 'bq-d',
  [ResourceTypeEnum.BIGQUERY_TABLE]: 'bq-t',
  [ResourceTypeEnum.NETWORK_WEB_APPLICATION_FIREWALL]: 'nafw',
  [ResourceTypeEnum.NETWORK_DNS_PUBLIC]: 'dns-pb',
  [ResourceTypeEnum.NETWORK_DNS_PRIVATE]: 'dns-pr',
  [ResourceTypeEnum.NETWORK_HOSTED_ZONE]: 'hz',
  [ResourceTypeEnum.NETWORK_HEALTH_CHECK]: 'hc',
  [ResourceTypeEnum.NETWORK_DOMAIN]: 'nd',
  [ResourceTypeEnum.DB_DYNAMODB_TABLE]: 'db-dt',
  [ResourceTypeEnum.DB_MONGO]: 'db-mg',
  [ResourceTypeEnum.DB_CASSANDRA]: 'db-cs',
  [ResourceTypeEnum.DB_INFLUX]: 'db-in',
  [ResourceTypeEnum.DB_REDIS]: 'db-rd',
  [ResourceTypeEnum.DB_DDS]: 'db-dds',
  [ResourceTypeEnum.DB_GAUSSDB]: 'db-gs',
  [ResourceTypeEnum.DB_MARIADB]: 'db-ma',
  [ResourceTypeEnum.DB_COSMOSDB]: 'db-co',
  [ResourceTypeEnum.DB_UGO_EVALUATION_PROJECT]: 'ug-ep',
  [ResourceTypeEnum.DB_UGO_MIGRATION_PROJECT]: 'ug-mp',
  [ResourceTypeEnum.DB_SQL]: 'sql',
  [ResourceTypeEnum.DB_SQL_MANAGED_INSTANCE]: 'sql-i',
  [ResourceTypeEnum.DB_SQL_VIRTUAL_MACHINE]: 'sql-vm',
  [ResourceTypeEnum.DB_MYSQL]: 'mysql',
  [ResourceTypeEnum.DB_POSTGRESQL]: 'pos',
  [ResourceTypeEnum.DB_SQL_DATABASE]: 'sql-db',
  [ResourceTypeEnum.DB_SQL_USER]: 'sql-u',
  [ResourceTypeEnum.PUB_SUB]: 'pub',
  [ResourceTypeEnum.STORAGE_FILE]: 'sf',
  [ResourceTypeEnum.STORAGE_DATA_SHARE]: 'sds',
  [ResourceTypeEnum.STORAGE_BLOB]: 'blob',
  [ResourceTypeEnum.STORAGE_TABLE]: 's-tab',
  [ResourceTypeEnum.STORAGE_GLACIER_VAULT]: 'gv',
  [ResourceTypeEnum.OBJECT_BUCKET]: 'ob',
}

namespace HelperIntegration {
  export const encryptData = async (data) => {
    return await AwsKmsUtils.encryptKey(data)
  }
  export const getRegions = (provider) => {
    return regionMappings
      .filter((region) => region.Provider == provider)
      .map((region) => region.ID)
  }

  export const remakeVariant = async (variant, cloudData) => {
    const remakeRegion = ['regionId', 'zoneId', 'RegionId', 'ZoneId']
    remakeRegion.forEach((item) => {
      if (variant[item]) {
        variant[item] = cloudData.regionId
      }
    })

    const remakeField = [
      'instanceId',
      'instanceName',
      'serialNumber',
      'imageName',
      'imageId',
      'vpcId',
      'vpcName',
      'HostId',
      'ReservedInstancesId',
      'snapshotId',
      'VpcId',
      'GroupId',
      'GroupName',
      'InstanceId',
      'SubnetId',
      'NetworkInterfaceId',
      'loadBalancerId',
      'LoadBalancerId',
      'name',
      'VolumeId',
      'id',
      'project',
    ]

    remakeField.forEach((item) => {
      if (variant[item]) {
        variant[item] = uuid()
      }
    })

    return variant
    // return await AwsKmsUtils.encryptKey(variant)
  }
}

export default HelperIntegration
