export default (): Config => ({
  DB_USER: process.env.DB_USER,
  DB_PASSWORD: process.env.DB_PASSWORD,
  DB_HOST: process.env.DB_HOST,
  DB_PORT: process.env.DB_PORT,
  DB_NAME: process.env.DB_NAME,

  DATABASE_URL: process.env.DATABASE_URL,
  DATABASE_URL_REPLICA:
    process.env.DATABASE_URL_REPLICA || process.env.DATABASE_URL,

  APP_PORT: process.env.APP_PORT,
  ACCESS_TOKEN: process.env.ACCESS_TOKEN,
  EXTERNAL_ACCESS_TOKEN: process.env.EXTERNAL_ACCESS_TOKEN,

  TEMPLATE_URL: process.env.TEMPLATE_URL,
  SERVER_PING_BACK_ARN: process.env.SERVER_PING_BACK_ARN,
  SERVER_PING_BACK_DOMAIN: process.env.SERVER_PING_BACK_DOMAIN,
  ROOT_IAM_ROLE: process.env.ROOT_IAM_ROLE,

  CMP_ENDPOINT_GET_CURRENT_USER: process.env.CMP_ENDPOINT_GET_CURRENT_USER,

  URL_INFLUX_DB: process.env.URL_INFLUX_DB,

  DO_AUTHORIZATION_HOST: process.env.DO_AUTHORIZATION_HOST,
  DO_CLIENT_ID: process.env.DO_CLIENT_ID,
  DO_CLIENT_SECRET: process.env.DO_CLIENT_SECRET,
  DO_REDIRECT_URI: process.env.DO_REDIRECT_URI,
  DO_API_OAUTH_URI: process.env.DO_API_OAUTH_URI,
  DO_API_URI: process.env.DO_API_URI,

  AZURE_AUTHORIZATION_HOST: process.env.AZURE_AUTHORIZATION_HOST,
  AZURE_CLIENT_ID: process.env.AZURE_CLIENT_ID,
  AZURE_CLIENT_SECRET: process.env.AZURE_CLIENT_SECRET,
  AZURE_REDIRECT_URI: process.env.AZURE_REDIRECT_URI,
  AZURE_API_OAUTH_URI: process.env.AZURE_API_OAUTH_URI,
  AZURE_API_URI: process.env.AZURE_API_URI,

  JWT_MAX_AGE_SESSION: process.env.JWT_MAX_AGE_SESSION,
  JWT_SECRET: process.env.JWT_SECRET,

  SCHEDULER_HOST: process.env.SCHEDULER_HOST,

  // Audit Log
  messageQueue: {
    url: process.env.RABBITMQ_URL,
    queue: process.env.RABBITMQ_AUDITLOG_QUEUE,
    pattern: process.env.RABBITMQ_AUDITLOG_PATTERN,
  },

  // logger
  logger: {
    SERVICE_NAME: process.env.LOGGER_SERVICE_NAME,
    SLACK_WEBHOOK: process.env.LOGGER_SLACK_WEBHOOK,
  },

  // reporting framework
  reportingFw: {
    scheduleReportJobCategory: process.env.SCHEDULED_REPORT_JOB_CATEGORY,
  },

  // AWS S3 Bucket
  s3Bucket: {
    awsS3Region: process.env.AWS_S3_REGION,
    awsS3Bucket: process.env.AWS_S3_BUCKET,
    awsS3AccessKeyId: process.env.AWS_S3_ACCESS_KEY_ID,
    awsS3SecretAccessKey: process.env.AWS_S3_SECRET_ACCESS_KEY,
  },

  // ClickHouse
  clickhouse: {
    host: process.env.CLICKHOUSE_HOST,
    port: process.env.CLICKHOUSE_PORT,
    user: process.env.CLICKHOUSE_USER,
    password: process.env.CLICKHOUSE_PASSWORD,
    database: process.env.CLICKHOUSE_DATABASE,
  },
})

export interface Config {
  logger: LoggerConfig
  reportingFw: ReportingFrameworkConfig
  s3Bucket: AwsS3ServiceConfig
  clickhouse: ClickHouseConfig
  [key: string]: any
}

export interface LoggerConfig {
  SERVICE_NAME: string
  SLACK_WEBHOOK: string
}

export interface ReportingFrameworkConfig {
  scheduleReportJobCategory: string
}

export interface AwsS3ServiceConfig {
  awsS3Region: string
  awsS3Bucket: string
  awsS3AccessKeyId: string
  awsS3SecretAccessKey: string
}

export interface ClickHouseConfig {
  host: string
  port: string
  user: string
  password: string
  database: string
}
