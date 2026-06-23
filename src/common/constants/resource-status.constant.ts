import { ResourceDataState } from '@prisma/client'

export const ResourceStatusMapper = {
  AWS: {
    RUNNING: 'RUNNING',
    STOPPED: 'STOPPED',
  },
  GCP: {
    RUNNING: 'RUNNING',
    TERMINATED: 'STOPPED',
  },
  DO: {
    ACTIVE: 'RUNNING',
    OFF: 'STOPPED',
  },
}

export const ResourceFieldMapper = {
  AWS: {
    CREATED_AT: 'LaunchTime',
  },
  GCP: {
    CREATED_AT: 'creationTimestamp',
  },
  DO: {
    CREATED_AT: 'created_at',
  },
  AZURE: {
    CREATED_AT: 'timeCreated',
    STATUS: 'provisioningState',
  },
  TCC: {
    CREATED_AT: 'CreatedTime',
  },
  ALC: {
    CREATED_AT: 'created_at',
  },
}

export const ResourceStateMapper = {
  INSTANCE: {
    AWS: {
      PENDING: 'PENDING',
      RUNNING: 'RUNNING',
      STOPPED: 'STOPPED',
      STOPPING: 'STOPPING',
      'SHUTTING-DOWN': 'PROCESSING',
      TERMINATED: 'DELETED',
    },
    GCP: {
      STAGING: 'PENDING',
      RUNNING: 'RUNNING',
      TERMINATED: 'STOPPED',
      STOPPING: 'STOPPING',
      REPAIRING: 'PROCESSING',
      SUSPENDING: 'SUSPENDING',
      SUSPENDED: 'SUSPENDED',
    },
    DO: {
      NEW: 'PENDING',
      ACTIVE: 'RUNNING',
      OFF: 'STOPPED',
    },
    AZURE: {
      CREATING: 'PENDING',
      STARTING: 'PENDING',
      RUNNING: 'RUNNING',
      STOPPING: 'STOPPING',
      STOPPED: 'STOPPED',
      DEALLOCATING: 'PENDING',
      DEALLOCATED: 'STOPPED',
      FAILED: 'FAILED',
    },
    HUAWEI: {
      ACTIVE: 'RUNNING',
      SHUTOFF: 'STOPPED',
      BUILD: 'PENDING',
      DELETED: 'DELETED',
      ERROR: 'FAILED',
      HARD_REBOOT: 'PROCESSING',
      MIGRATING: 'PROCESSING',
      REBOOT: 'PROCESSING',
      RESIZE: 'PROCESSING',
      REVERT_RESIZE: 'PROCESSING',
      SHELVED: 'SHELVED',
      SHELVED_OFFLOADED: 'SHELVED_OFFLOADED',
      UNKNOWN: 'UNKNOWN',
      VERIFY_RESIZE: 'VERIFY_RESIZE',
    },
    ALC: {
      PENDING: 'PENDING',
      RUNNING: 'RUNNING',
      STARTING: 'PENDING',
      STOPPING: 'STOPPING',
      STOPPED: 'STOPPED',
    },
    TCC: {
      PENDING: 'CREATING',
      LAUNCH_FAILED: 'FAILED',
      RUNNING: 'RUNNING',
      STOPPED: 'STOPPED',
      STARTING: 'PROCESSING',
      STOPPING: 'STOPPING',
      REBOOTING: 'PROCESSING',
      SHUTDOWN: 'PROCESSING',
      TERMINATING: 'PROCESSING',
    },
  },
  SNAPSHOT: {
    AWS: {
      PENDING: 'PENDING',
      COMPLETED: 'RUNNING',
    },
    GCP: {},
    DO: {},
    AZURE: {
      UNATTACHED: 'RUNNING',
      ATTACHED: 'RUNNING',
      RESERVED: 'RUNNING',
      FROZEN: 'RUNNING',
      ACTIVESAS: 'RUNNING',
      ACTIVESASFROZEN: 'RUNNING',
      READYTOUPLOAD: 'RUNNING',
      ACTIVEUPLOAD: 'RUNNING',
    },
    ALC: {
      ACCOMPLISHED: 'RUNNING',
      FAILED: 'FAILED',
      ALL: 'RUNNING',
      PROGRESSING: 'PENDING',
    },
  },
  RESERVED_INSTANCE: {
    AWS: {
      'PAYMENT-PENDING': 'PENDING',
      ACTIVE: 'RUNNING',
    },
    AZURE: {
      BILLINGFAILED: 'FAILED',
      CANCELLED: 'CANCELLED',
      CONFIRMEDBILLING: 'PENDING',
      CONFIRMEDRESOURCEHOLD: 'PROCESSING',
      CREATED: 'RUNNING',
      CREATING: 'PENDING',
      EXPIRED: 'FAILED',
      FAILED: 'FAILED',
      MERGED: 'PROCESSING',
      PENDINGBILLING: 'PENDING',
      PENDINGRESOURCEHOLD: 'PENDING',
      SPLIT: 'RUNNING',
      SUCCEEDED: 'RUNNING',
    },
    ALC: {
      CREATING: 'PENDING',
      ACTIVE: 'RUNNING',
      EXPIRED: 'FAILED',
      UPDATING: 'PENDING',
    },
    TCC: {
      ACTIVE: 'RUNNING', // to be created
      PENDING: 'PENDING', // waiting to be created
      RETIRED: 'FAILED', // expired
    },
  },
  NETWORK_INTERFACE: {
    AWS: {
      ASSOCIATED: 'RUNNING',
      ATTACHING: 'RUNNING',
      AVAILABLE: 'RUNNING',
      DETACHING: 'RUNNING',
      'IN-USE': 'RUNNING',
    },
    AZURE: {
      DELETING: 'PENDING',
      FAILED: 'FAILED',
      UPDATING: 'PENDING',
      SUCCEEDED: 'RUNNING',
    },
    ALC: {
      ATTACHING: 'PENDING',
      AVAILABLE: 'RUNNING',
      DELETING: 'PENDING',
      DETACHING: 'RUNNING',
      INUSE: 'RUNNING',
    },
    TCC: {
      PENDING: 'PENDING', // Creating
      AVAILABLE: 'RUNNING', //  Available
      ATTACHING: 'PENDING', // Binding
      DETACHING: 'PENDING', // Unbinding
      DELETING: 'PENDING', // Deleting,
    },
  },
  NAT_GATEWAY: {
    AWS: {
      PENDING: 'PENDING',
      FAILED: 'FAILED',
      AVAILABLE: 'RUNNING',
      DELETING: 'PENDING',
      DELETED: 'DELETED',
    },
  },
  SPOT_INSTANCE: {
    AWS: {
      ACTIVE: 'RUNNING',
      CANCELLED: 'STOPPED',
      CLOSED: 'DELETED',
      FAILED: 'FAILED',
      OPEN: 'RUNNING',
    },
  },
  SUBNET: {
    AWS: {
      AVAILABLE: 'RUNNING',
      PENDING: 'PENDING',
    },
    HUAWEI: {
      ACTIVE: 'RUNNING',
      ERROR: 'FAILED',
      UNKNOWN: 'UNKNOWN',
    },
  },
  IMAGE: {
    AWS: {
      AVAILABLE: 'RUNNING',
      TRANSIENT: 'RUNNING',
      DEREGISTERED: 'PENDING',
      ERROR: 'ERROR',
      FAILED: 'ERROR',
      INVALID: 'ERROR',
      PENDING: 'PENDING',
    },
    DO: {
      NEW: 'PENDING',
      PENDING: 'PENDING',
      AVAILABLE: 'RUNNING',
      DELETED: 'DELETED',
      RETIRED: 'RETIRED',
    },
    GCP: {
      PENDING: 'PENDING',
      FAILED: 'ERROR',
      READY: 'RUNNING',
    },
    AZURE: {
      CREATING: 'PENDING',
      DELETING: 'PENDING',
      FAILED: 'FAILED',
      UPDATING: 'PENDING',
      SUCCEEDED: 'RUNNING',
    },
    ALC: {
      CREATING: 'PENDING',
      WAITING: 'PENDING',
      AVAILABLE: 'RUNNING',
      UNAVAILABLE: 'STOPPED',
      CREATEFAILED: 'FAILED',
      DEPRECATED: 'STOPPED',
    },
    HUAWEI: {
      ACTIVE: 'RUNNING',
      QUEUED: 'PENDING',
      SAVING: 'PROCESSING',
      DELETED: 'DELETED',
      KILLED: 'FAILED',
    },
    TCC: {
      CREATING: 'PENDING',
      NORMAL: 'RUNNING',
      CREATEFAILED: 'FAILED',
      USING: 'RUNNING',
      SYNCING: 'PENDING',
      IMPORTING: 'PENDING',
      IMPORTFAILED: 'FAILED',
    },
  },
  HOST: {
    AWS: {
      AVAILABLE: 'RUNNING',
      PENDING: 'PENDING',
      PERMANENT_FAILURE: 'FAILED',
      RELEASED: 'DELETED',
      RELEASED_PERMANENT_FAILURE: 'FAILED',
      UNDER_ASSESSMENT: 'STOPPED',
    },
    AZURE: {
      DELETING: 'PENDING',
      FAILED: 'FAILED',
      UPDATING: 'PENDING',
      SUCCEEDED: 'RUNNING',
    },
    ALC: {
      AVAILABLE: 'RUNNING',
      UNDERASSESSMENT: 'STOPPED',
      PERMANENTFAILURE: 'FAILED',
      TEMPUNAVAILABLE: 'STOPPED',
      REDEPLOYING: 'PENDING',
    },
  },
  LOAD_BALANCER: {
    AWS: {
      ACTIVE: 'RUNNING',
      ACTIVE_IMPAIRED: 'RUNNING',
      FAILED: 'FAILED',
      PROVISIONING: 'PENDING',
    },
    AZURE: {
      DELETING: 'PENDING',
      FAILED: 'FAILED',
      UPDATING: 'PENDING',
      SUCCEEDED: 'RUNNING',
    },
    ALC: {
      INACTIVE: 'FAILED',
      ACTIVE: 'RUNNING',
      LOCKED: 'FAILED',
    },
    // See doc at https://www.tencentcloud.com/document/api/214/33848#LoadBalancer
    TCC: {
      0: 'PENDING',
      1: 'RUNNING',
    },
    DO: {
      NEW: 'PENDING',
      ACTIVE: 'RUNNING',
    },
  },
  LOAD_BALANCER_APPLICATION: {
    ALC: {
      INACTIVE: 'FAILED',
      ACTIVE: 'RUNNING',
      PROVISIONING: 'PENDING',
      CONFIGURING: 'PENDING',
      CREATEFAILED: 'FAILED',
    },
  },
  LOAD_BALANCER_ELASTIC_IP: {
    HUAWEI: {
      ACTIVE: 'RUNNING',
      PENDING_CREATE: 'PENDING',
      ERROR: 'FAILED',
    },
  },
  LOAD_BALANCER_NETWORK: {
    ALC: {
      INACTIVE: 'FAILED',
      ACTIVE: 'RUNNING',
      PROVISIONING: 'PENDING',
      CONFIGURING: 'PENDING',
      CREATEFAILED: 'FAILED',
    },
  },
  GLOBAL_ADDRESS: {
    GCP: {
      RESERVED: 'RUNNING',
      RESERVING: 'PENDING',
      IN_USE: 'RUNNING',
    },
  },
  SECURITY_GROUP: {
    AZURE: {
      DELETING: 'PENDING',
      FAILED: 'FAILED',
      UPDATING: 'PENDING',
      SUCCEEDED: 'RUNNING',
    },
  },
  FIREWALL: {
    AZURE: {
      SUCCEEDED: 'RUNNING',
      UPDATING: 'RUNNING',
      FAILED: 'FAILED',
      DELETING: 'PENDING',
    },
    DO: {
      WAITING: 'PENDING',
      SUCCEEDED: 'RUNNING',
      FAILED: 'FAILED',
    },
  },
  ELASTIC_IP: {
    ALC: {
      ASSOCIATING: 'PENDING',
      UNASSOCIATING: 'PENDING',
      INUSE: 'RUNNING',
      AVAILABLE: 'RUNNING',
      RELEASING: 'PENDING',
    },
    HUAWEI: {
      ACTIVE: 'RUNNING',
      FREEZED: 'STOPPED',
      BIND_ERROR: 'FAILED',
      BINDING: 'PENDING',
      PENDING_DELETE: 'PENDING',
      PENDING_CREATE: 'PENDING',
      PENDING_UPDATE: 'PENDING',
      DOWN: 'STOPPED',
      ELB: 'RUNNING',
      ERROR: 'FAILED',
    },
    TCC: {
      CREATING: 'PENDING', // (creating),
      BINDING: 'PENDING', // (binding),
      BIND: 'RUNNING', // (bound),
      UNBINDING: 'PENDING', // (unbinding),
      UNBIND: 'PENDING', // (unbound),
      OFFLINING: 'PENDING', // (releasing),
      BIND_ENI: 'RUNNING', // (Bind the dangling ENI)
    },
  },
  DNS: {
    HUAWEI: {
      ACTIVE: 'RUNNING',
    },
    AZURE: {
      SUCCEEDED: 'RUNNING',
      CREATING: 'PENDING',
      UPDATING: 'PENDING',
      DELETING: 'PENDING',
      FAILED: 'FAILED',
      CANCELED: 'DELETED',
    },
  },
  VPC: {
    ALC: {
      PENDING: 'PENDING',
      AVAILABLE: 'RUNNING',
    },
    HUAWEI: {
      OK: 'RUNNING',
      CREATING: 'PENDING',
    },
  },
  VOLUME: {
    HUAWEI: {
      AVAILABLE: 'RUNNING',
    },
    ALC: {
      IN_USE: 'RUNNING',
      AVAILABLE: 'RUNNING',
      ATTACHING: 'PENDING',
      DETACHING: 'PENDING',
      CREATING: 'PENDING',
      REINITING: 'PENDING',
      ALL: 'RUNNING',
    },
    TCC: {
      UNATTACHED: 'STOPPED',
      ATTACHING: 'PENDING',
      ATTACHED: 'RUNNING',
      DETACHING: 'PENDING',
      EXPANDING: 'PENDING',
      ROLLBACKING: 'PENDING',
      TORECYCE: 'PENDING',
      DUMPING: 'PENDING',
    },
  },
  RDS: {
    HUAWEI: {
      ACTIVE: 'RUNNING',
      BUILD: 'PENDING',
      FAILED: 'ERROR',
      FROZEN: 'STOPPED',
      MODIFYING: 'PROCESSING',
      REBOOTING: 'PROCESSING',
      RESTORING: 'PROCESSING',
      'MODIFYING INSTANCE TYPE': 'PROCESSING',
      SWITCHOVER: 'PROCESSING',
      MIGRATING: 'PROCESSING',
      'BACKING UP': 'PROCESSING',
      'MODIFYING DATABASE PORT': 'PROCESSING',
      'STORAGE FULL': 'ERROR',
    },
    AWS: {
      AVAILABLE: 'RUNNING',
      'BACKING-UP': 'PENDING',
      BACKTRACKING: 'PENDING',
      'CLONING-FAILED': 'FAILED',
      'FAILING-OVER': 'FAILED',
      CREATING: 'PENDING',
      DELETING: 'PENDING',
      FAILED: 'FAILED',
      'INACCESSIBLE-ENCRYPTION-CREDENTIALS': 'ERROR',
      'INACCESSIBLE-ENCRYPTION-CREDENTIALS-RECOVERABLE': 'ERROR',
      MIGRATING: 'PENDING',
      'MIGRATION-FAILED': 'FAILED',
      MAINTENANCE: 'PROCESSING',
      MODIFYING: 'PROCESSING',
      PROMOTING: 'PROCESSING',
      REBOOTING: 'PROCESSING',
      'RESETTING-MASTER-CREDENTIALS': 'PROCESSING',
      RENAMING: 'PROCESSING',
      'RESTORE-ERROR': 'ERROR',
      STARTING: 'PENDING',
      STOPPED: 'STOPPED',
      STOPPING: 'STOPPING',
      'STORAGE-FULL': 'ERROR',
      'STORAGE-OPTIMIZATION': 'PROCESSING',
      'UPDATE-IAM-DB-AUTH': 'PROCESSING',
      UPGRADING: 'PROCESSING',
    },
    TCC: {
      CREATING: 'PENDING',
      RUNNING: 'RUNNING',
      ISOLATING: 'STOPPING',
      ISOLATED: 'STOPPED',
      ACTIVATING: 'PROCESSING', // de-isolation
      OFFLINING: 'STOPPING',
      OFFLINED: 'STOPPED',
      DELETING: 'PENDING',
      DELETED: 'DELETED',
    },
    ALC: {
      CREATING: 'PENDING',
      RUNNING: 'RUNNING',
      DELETING: 'PENDING',
      DELETED: 'DELETED',
      REBOOTING: 'PROCESSING',
      INS_MAINTAINING: 'PENDING',
      SWITCHING: 'PROCESSING',
      DBNODECREATING: 'PROCESSING',
      DBNODEDELETING: 'PROCESSING',
      CLASSCHANGING: 'PENDING',
      NETADDRESSCREATING: 'PROCESSING',
      NETADDRESSDELETING: 'PROCESSING',
      NETADDRESSMODIFYING: 'PROCESSING',
      MINORVERSIONUPGRADING: 'PENDING',
      STORAGE_EXPANDIN: 'PROCESSING',
      UPGRADE_FORBIDDEN: 'FAILED',
      TRANSING: 'PENDING',
      SSL_MODIFYING: 'PENDING',
      TDEMODIFYING: 'PENDING',
      CONFIG_SWITCHING: 'PENDING',
      ROLE_SWITCHING: 'PENDING',
    },
  },
  RDS_INSTANCE: {
    AWS: {
      AVAILABLE: 'RUNNING',
      'BACKING-UP': 'PENDING',
      'CONFIGURING-ENHANCED-MONITORING': 'PENDING',
      'CONFIGURING-IAM-DATABASE-AUTH': 'PENDING',
      'CONFIGURING-LOG-EXPORTS': 'PENDING',
      'CONVERTING-TO-VPC': 'PENDING',
      CREATING: 'PENDING',
      DELETING: 'PENDING',
      FAILED: 'FAILED',
      'INACCESSIBLE-ENCRYPTION-CREDENTIALS': 'ERROR',
      'INACCESSIBLE-ENCRYPTION-CREDENTIALS-RECOVERABLE': 'ERROR',
      'INCOMPATIBLE-NETWORK': 'ERROR',
      'INCOMPATIBLE-OPTION-GROUP': 'ERROR',
      'INCOMPATIBLE-PARAMETERS': 'ERROR',
      'INCOMPATIBLE-RESTORE': 'ERROR',
      'INSUFFICIENT-CAPACITY': 'ERROR',
      MAINTENANCE: 'PROCESSING',
      MODIFYING: 'PROCESSING',
      'MOVING-TO-VPC': 'PROCESSING',
      REBOOTING: 'PROCESSING',
      'RESETTING-MASTER-CREDENTIALS': 'PROCESSING',
      RENAMING: 'PROCESSING',
      'RESTORE-ERROR': 'ERROR',
      STARTING: 'PENDING',
      STOPPED: 'STOPPED',
      STOPPING: 'STOPPING',
      'STORAGE-FULL': 'ERROR',
      'STORAGE-OPTIMIZATION': 'PROCESSING',
      UPGRADING: 'PROCESSING',
    },
    ALC: {
      CREATING: 'PENDING',
      RUNNING: 'RUNNING',
      DELETING: 'PENDING',
      REBOOTING: 'PROCESSING',
      DBINSTANCECLASSCHANGING: 'PENDING',
      TRANSING: 'PENDING',
      ENGINEVERSIONUPGRADING: 'PROCESSING',
      TRANSINGTOOTHER: 'PENDING',
      GUARDDBINSTANCECREATING: 'PENDING',
      RESTORING: 'PROCESSING',
      IMPORTING: 'PROCESSING',
      IMPORTINGFROMOTHERS: 'PROCESSING',
      DBINSTANCENETTYPECHANGING: 'PENDING',
      GUARDSWITCHING: 'PENDING',
      INS_CLONING: 'PENDING',
      RELEASED: 'RUNNING',
    },
    TCC: {
      0: 'CREATING',
      1: 'RUNNING',
      4: 'STOPPING', // isolating
      5: 'STOPPED', // isolated
    },
    AZURE: {
      READY: 'RUNNING',
      INACCESSIBLE: 'FAILED',
      DROPPING: 'PENDING',
      DISABLED: 'STOPPED',
    },
    GCP: {
      SQL_INSTANCE_STATE_UNSPECIFIED: 'UNKNOWN',
      RUNNABLE: 'RUNNING',
      SUSPENDED: 'STOPPED',
      PENDING_DELETE: 'PENDING',
      PENDING_CREATE: 'PENDING',
      MAINTENANCE: 'PROCESSING',
      FAILED: 'FAILED',
    },
  },
  RDS_DB_RESERVED_INSTANCE: {
    AWS: {
      'PAYMENT-PENDING': 'PENDING',
      ACTIVE: 'RUNNING',
    },
  },
  // RDS DB Snapshot
  RDS_SNAPSHOT: {
    AWS: {
      AVAILABLE: 'RUNNING',
    },
  },
  RDS_CLUSTER_SNAPSHOT: {
    AWS: {
      AVAILABLE: 'RUNNING',
      COPING: 'PENDING',
      CREATING: 'PENDING',
    },
  },
  // ? TencentCloud only -- Begin
  RDS_CYNOSDB_INSTANCE: {
    TCC: {
      // ! missing documentation for this value
    },
  },
  RDS_DB_SUBNET_GROUP: {
    AWS: {
      COMPLETE: 'RUNNING',
    },
  },
  RDS_EVENT_SUBSCRIPTION: {
    AWS: {
      CREATING: 'PENDING',
      MODIFYING: 'PROCESSING',
      DELETING: 'PENDING',
      ACTIVE: 'RUNNING',
      'NO-PERMISSION': 'ERROR',
      'TOPIC-NOT-EXIST': 'ERROR',
    },
  },
  // ? TencentCloud only -- End
  NON_RDS: {
    HUAWEI: {
      NORMAL: 'RUNNING',
      ABNORMAL: 'ERROR',
      CREATING: 'PENDING',
      FROZEN: 'STOPPED',
      DATA_DISK_FULL: 'ERROR',
      CREATEFAIL: 'ERROR',
      ENLARGEFAIL: 'ERROR',
    },
  },
  REDIS_CACHE: {
    AZURE: {
      SUCCEEDED: 'RUNNING',
      CREATING: 'PENDING',
      DELETING: 'PENDING',
      LINKING: 'PENDING',
      PROVISIONING: 'PENDING',
      RECOVERINGSCALEFAILURE: 'PENDING',
      SCALING: 'PENDING',
      UNLINKING: 'PENDING',
      UNPROVISIONING: 'PENDING',
      UPDATING: 'PENDING',
      FAILED: 'FAILED',
      DISABLED: 'STOPPED',
    },
  },
  DDS: {
    HUAWEI: {
      NORMAL: 'RUNNING',
      ABNORMAL: 'ERROR',
      CREATING: 'PENDING',
      FROZEN: 'STOPPED',
      DATA_DISK_FULL: 'ERROR',
      CREATEFAIL: 'ERROR',
      ENLARGEFAIL: 'ERROR',
    },
  },
  UGO_EVALUATION_PROJECT: {
    HUAWEI: {
      COMPLETED: 'RUNNING',
      PENDING: 'PENDING',
      FAILED: 'ERROR',
      STOPPED: 'STOPPED',
    },
  },
  UGO_MIGRATION_PROJECT: {
    HUAWEI: {
      SUCCESS: 'RUNNING',
      PENDING: 'PENDING',
      FAILED: 'ERROR',
      WAITING: 'PENDING',
      IGNORE: 'STOPPED',
    },
  },
  SQL_DATABASE: {
    AZURE: {
      READY: 'RUNNING',
      INACCESSIBLE: 'FAILED',
      DROPPING: 'PENDING',
      DISABLED: 'STOPPED',
    },
  },
  SQL_MANAGED_INSTANCE: {
    AZURE: {
      ACCEPTED: 'RUNNING',
      CANCELED: 'DELETED',
      CREATED: 'RUNNING',
      CREATING: 'PENDING',
      DELETED: 'DELETED',
      DELETING: 'PENDING',
      FAILED: 'FAILED',
      NOTSPECIFIED: 'RUNNING',
      REGISTERING: 'PENDING',
      RUNNING: 'RUNNING',
      SUCCEEDED: 'RUNNING',
      TIMEDOUT: 'FAILED',
      UNKNOWN: 'UNKNOWN',
      UNRECOGNIZED: 'FAILED',
      UPDATING: 'PENDING',
    },
  },
  SQL_VIRTUAL_MACHINE: {
    AZURE: {
      READY: 'RUNNING',
      INACCESSIBLE: 'FAILED',
      DROPPING: 'PENDING',
      DISABLED: 'STOPPED',
      PROVISIONING: 'PENDING',
      FAILED: 'FAILED',
    },
  },
  BLOB_STORAGE: {
    AZURE: {
      AVAILABLE: 'RUNNING',
      BREAKING: 'PENDING',
      BROKEN: 'FAILED',
      EXPIRED: 'FAILED',
      LEASED: 'RUNNING',
    },
  },
  DB_DYNAMODB_TABLE: {
    AWS: {
      CREATING: 'PENDING',
      UPDATING: 'PENDING',
      DELETING: 'PENDING',
      ACTIVE: 'RUNNING',
      INACCESSIBLE_ENCRYPTION_CREDENTIALS: 'ERROR',
      ARCHIVING: 'PROCESSING',
      ARCHIVED: 'RUNNING',
    },
  },
  GAUSSDB: {
    HUAWEI: {
      BUILD: 'PENDING',
      ACTIVE: 'RUNNING',
      FAILED: 'ERROR',
      FROZEN: 'STOPPED',
      EXPANDING: 'PROCESSING',
      REBOOTING: 'PROCESSING',
      UPGRADING: 'PROCESSING',
      RESTORING: 'PROCESSING',
      'BACKING UP': 'PROCESSING',
      'REDUCING REPLICATION': 'PROCESSING',
      'STORAGE FULL': 'ERROR',
    },
  },
  COSMOS_DB: {
    AZURE: {
      CREATING: 'PENDDING',
      SUCCEEDED: 'RUNNING',
      UPDATING: 'RUNNING',
      DELETIONFAILED: 'FAILED',
      DELETING: 'PENDING',
    },
  },
  DB_CASSANDRA: {
    AZURE: {
      CREATING: 'PENDDING',
      SUCCEEDED: 'RUNNING',
      UPDATING: 'RUNNING',
      DELETING: 'PENDING',
      CANCELED: 'DELETED',
      FAILED: 'FAILED',
    },
  },
  MARIADB: {
    TCC: {
      0: 'PENDING', // creating
      1: 'PROCESSING', // running task
      2: 'RUNNING', // running
      3: 'FAILED', // uninitialized
      '-1': 'STOPPED', // isolated
      4: 'PENDING', // initializing
      5: 'STOPPING', // eliminating
      6: 'PENDING', // restarting
      7: 'PROCESSING', // migrating data
    },
  },
  MYSQLDB: {
    TCC: {
      0: 'PENDING', // creating
      1: 'RUNNING', // running
      4: 'STOPPING', // isolating
      5: 'STOPPED', // isolated
    },
  },
  WEB_APPLICATON_FIREWALL: {
    AZURE: {
      SUCCEEDED: 'RUNNING',
      UPDATING: 'RUNNING',
      FAILED: 'FAILED',
      DELETING: 'PENDING',
    },
  },
  STORAGE_DATA_SHARE: {
    AZURE: {
      SUCCEEDED: 'RUNNING',
      CREATING: 'PENDING',
      MOVING: 'PENDING',
      DELETING: 'PENDING',
      FAILED: 'FAILED',
    },
  },
  FILE_STORAGE: {
    HUAWEI: {
      '100': 'CREATING',
      '200': 'RUNNING',
      '400': 'DELETED',
      '303': 'ERROR',
    },
    AWS: {
      AVAILABLE: 'RUNNING',
      CREATING: 'PENDING',
      UPDATING: 'PENDING',
      DELETING: 'PENDING',
      FAILED: 'FAILED',
      MISCONFIGURED: 'ERROR',
      MISCONFIGURED_UNAVAILABLE: 'ERROR',
    },
    AZURE: {
      AVAILABLE: 'RUNNING',
      BREAKING: 'PENDING',
      BROKEN: 'FAILED',
      EXPIRED: 'FAILED',
      LEASED: 'RUNNING',
    },
  },
  ROUTE53_RESOLVER_RULE: {
    AWS: {
      COMPLETE: 'RUNNING',
    },
  },
  MQ_BROKER: {
    AWS: {
      CREATION_FAILED: 'FAILED',
      CREATION_IN_PROGRESS: 'PENDING',
      CRITICAL_ACTION_REQUIRED: 'ERROR',
      DELETION_IN_PROGRESS: 'PENDING',
      REBOOT_IN_PROGRESS: 'PENDING',
      RUNNING: 'RUNNING',
    },
  },
  KMS: {
    AWS: {
      TRUE: 'RUNNING',
      FALSE: 'STOPPED',
    },
  },
  DATABASE_CLUSTER: {
    DO: {
      CREATING: 'PENDING',
      ONLINE: 'RUNNING',
      OFF: 'STOPPED',
    },
  },
  ROUTE53_RESOLVER_ENDPOINT: {
    AWS: {
      OPERATIONAL: 'RUNNING',
      CREATING: 'PENDING',
      UPDATING: 'PENDING',
      DELETING: 'PENDING',
      AUTO_RECOVERING: 'PENDING',
      ACTION_NEEDED: 'ERROR',
    },
  },
  ELASTIC_CACHE: {
    AWS: {
      AVAILABLE: 'RUNNING',
      CREATING: 'PENDING',
      DELETED: 'DELETED',
      DELETING: 'PENDING',
      MODIFYING: 'PENDING',
      RESTORE_FAILED: 'FAILED',
    },
  },
  ELASTIC_CACHE_SNAPSHOT: {
    AWS: {
      AVAILABLE: 'RUNNING',
      CREATING: 'PENDING',
      RESTORING: 'PENDING',
      COPYING: 'PENDING',
      DELETING: 'PENDING',
    },
  },
  ELASTIC_BEANSTALK_VERSION: {
    AWS: {
      UNPROCESSED: 'FAILED',
      PROCESSING: 'PENDING',
      BUILDING: 'RUNNING',
      PROCESSED: 'RUNNING',
      FAILED: 'FAILED',
    },
  },
  ELASTIC_BEANSTALK_ENV: {
    AWS: {
      READY: 'RUNNING',
      TERMINATING: 'PENDING',
      UPDATING: 'PENDING',
      LAUCHING: 'PENDING',
    },
  },
  ELASTIC_BEANSTALK_CONFIG_TEMPLATE: {
    AWS: {
      DEPLOYED: 'RUNNING',
      TERMINATING: 'PENDING',
      UPDATING: 'PENDING',
      LAUCHING: 'PENDING',
    },
  },
  // AWS CloudFront: Distribution & Streaming Distribution should share the same status mapping
  CLOUDFRONT_DISTRIBUTION: {
    AWS: {
      DEPLOYED_ENABLED: ResourceDataState.RUNNING,
      DEPLOYED_DISABLED: ResourceDataState.SUSPENDED,
      DEPLOYING_ENABLED: ResourceDataState.PENDING,
      DEPLOYING_DISABLED: ResourceDataState.SUSPENDING,
    },
  },
  ELEMENTAL_MEDIALIVE_CHANNEL: {
    AWS: {
      CREATE_FAILED: ResourceDataState.FAILED,
      CREATING: ResourceDataState.PENDING,
      DELETED: ResourceDataState.DELETED,
      DELETING: ResourceDataState.PENDING,
      IDLE: ResourceDataState.SUSPENDED,
      RECOVERING: ResourceDataState.PROCESSING,
      RUNNING: ResourceDataState.RUNNING,
      STARTING: ResourceDataState.PENDING,
      STOPPING: ResourceDataState.STOPPING,
      UPDATE_FAILED: ResourceDataState.FAILED,
      UPDATING: ResourceDataState.PROCESSING,
    },
  },
  ELEMENTAL_MEDIALIVE_INPUT: {
    AWS: {
      ATTACHED: ResourceDataState.RUNNING,
      CREATING: ResourceDataState.PENDING,
      DELETED: ResourceDataState.DELETED,
      DELETING: ResourceDataState.RUNNING,
      DETACHED: ResourceDataState.STOPPED,
    },
  },
  ELEMENTAL_MEDIALIVE_INPUT_SECURITY_GROUP: {
    AWS: {
      DELETED: ResourceDataState.DELETED,
      IDLE: ResourceDataState.PENDING,
      IN_USE: ResourceDataState.RUNNING,
      UPDATING: ResourceDataState.PROCESSING,
    },
  },
  ELEMENTAL_MEDIACONNECT_FLOW: {
    AWS: {
      ACTIVE: ResourceDataState.RUNNING,
      DELETING: ResourceDataState.PROCESSING,
      ERROR: ResourceDataState.FAILED,
      STANDBY: ResourceDataState.SUSPENDED,
      STARTING: ResourceDataState.PENDING,
      STOPPING: ResourceDataState.STOPPING,
      UPDATING: ResourceDataState.PROCESSING,
    },
  },
  ELEMENTAL_MEDIASTORE_CONTAINER: {
    AWS: {
      ACTIVE: ResourceDataState.RUNNING,
      CREATING: ResourceDataState.PENDING,
      DELETING: ResourceDataState.PROCESSING,
    },
  },
  ECS_CLUSTER: {
    AWS: {
      ACTIVE: ResourceDataState.RUNNING,
      PROVISIONING: ResourceDataState.PENDING,
      DEPROVISIONING: ResourceDataState.PENDING,
      FAILED: ResourceDataState.FAILED,
      INACTIVE: ResourceDataState.STOPPED,
    },
  },
  ECS_SERVICE: {
    AWS: {
      ACTIVE: ResourceDataState.RUNNING,
      DRAINING: ResourceDataState.PENDING,
      INACTIVE: ResourceDataState.STOPPED,
    },
  },
  ECS_TASK: {
    AWS: {
      ACTIVE: ResourceDataState.RUNNING,
      DRAINING: ResourceDataState.PENDING,
      INACTIVE: ResourceDataState.STOPPED,
    },
  },
  ECS_TASK_DEFINITION: {
    AWS: {
      ACTIVE: ResourceDataState.RUNNING,
      DELETE_IN_PROGRESS: ResourceDataState.PENDING,
      INACTIVE: ResourceDataState.STOPPED,
    },
  },
  ECS_CONTAINER_INSTANCE: {
    AWS: {
      ACTIVE: ResourceDataState.RUNNING,
      REGISTERING: ResourceDataState.PENDING,
      REGISTRATION_FAILED: ResourceDataState.FAILED,
      DEREGISTERING: ResourceDataState.PENDING,
      DRAINING: ResourceDataState.PENDING,
      INACTIVE: ResourceDataState.STOPPED,
    },
  },
  AWS_API_GATEWAY_DOMAIN_NAME: {
    AWS: {
      AVAILABLE: ResourceDataState.RUNNING,
      PENDING: ResourceDataState.PENDING,
      UPDATING: ResourceDataState.PENDING,
      PENDING_CERTIFICATE_REIMPORT: ResourceDataState.PENDING,
      PENDING_OWNERSHIP_VERIFICATION: ResourceDataState.PENDING,
    },
  },
}

export enum ManageStatus {
  MANAGED = 'Managed',
  UNMANAGED = 'Unmanaged',
}
