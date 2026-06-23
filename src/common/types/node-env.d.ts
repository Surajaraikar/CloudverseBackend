/* eslint-disable @typescript-eslint/no-unused-vars */
declare namespace NodeJS {
  interface ProcessEnv {
    DB_USER: string
    DB_PASSWORD: string
    DB_HOST: string
    DB_PORT: string
    DB_NAME: string
    DATABASE_URL: string

    REDIS_HOST: string
    REDIS_PORT: string
    REDIS_USER: string
    REDIS_PASSWORD: string
    REDIS_PORT_MOUNT: string

    ENV_DEPLOY: string
    APP_NAME: string
    APP_PORT: string
    ACCESS_TOKEN: string
    EXTERNAL_ACCESS_TOKEN: string
    USER_CALLBACK: string

    SCHEDULER_HOST: string
    SCHEDULER_JOB_CATEGORY: string
    SCHEDULED_REPORT_JOB_CATEGORY: string

    TEMPLATE_URL: string
    SERVER_PING_BACK_ARN: string
    SERVER_PING_BACK_DOMAIN: string
    ROOT_IAM_ROLE: string

    CMP_ENDPOINT_GET_CURRENT_USER: string

    URL_INFLUX_DB: string

    DO_AUTHORIZATION_HOST: string
    DO_CLIENT_ID: string
    DO_CLIENT_SECRET: string
    DO_REDIRECT_URI: string
    DO_API_OAUTH_URI: string
    DO_API_URI: string

    AZURE_AUTHORIZATION_HOST: string
    AZURE_CLIENT_ID: string
    AZURE_CLIENT_SECRET: string
    AZURE_REDIRECT_URI: string
    AZURE_API_OAUTH_URI: string
    AZURE_API_URI: string

    JWT_MAX_AGE_SESSION: string
    JWT_SECRET: string

    PLATFORM_IAM_EVALUATE_URL: string

    ELASTIC_APM_SERVER_URL: string
    ELASTIC_APM_SERVICE_NAME: string
    ELASTIC_APM_ENVIRONMENT: string

    RABBITMQ_URL: string
    RABBITMQ_AUDITLOG_QUEUE: string
    RABBITMQ_AUDITLOG_PATTERN: string
    RABBITMQ_JOB_TRIGGER_QUEUE: string
    RABBITMQ_JOB_RESPONSE_QUEUE: string
    RABBITMQ_JOB_TRIGGER_EXCHANGE: string
    RABBITMQ_JOB_RESPONSE_EXCHANGE: string
    RABBITMQ_ROUTING_KEY: string

    // Alarm
    RABBITMQ_ALARM_TRIGGER_EXCHANGE: string
    RABBITMQ_ALARM_ROUTING_KEY: string
    RABBITMQ_ALARM_NOTIFICATION_EXCHANGE: string
    // RabbitMQ notification
    RABBITMQ_NOTIFICATION_EVENT_QUEUE: string

    RABBITMQ_BUDGET_EXCHANGE: string
    RABBITMQ_POLICY_EXCHANGE: string
    RABBITMQ_ACCOUNT_EXCHANGE: string
    RABBITMQ_DEPARTMENT_EXCHANGE: string
    RABBITMQ_PRODUCT_EXCHANGE: string
    RABBITMQ_ASSET_EXCHANGE: string
    RABBITMQ_USER_EXCHANGE: string
    RABBITMQ_POLICY_DIRECT_EXCHANGE: string
    RABBITMQ_USER_FANOUT_EXCHANGE: string
    RABBITMQ_COST_EXCHANGE: string
    RABBITMQ_CUSTOM_RECOMMENDATION_EXCHANGE: string
    RABBITMQ_CUSTOM_RECOMMENDATION_QUEUE: string

    LOGGER_SERVICE_NAME: string
    LOGGER_SLACK_WEBHOOK: string

    X_PENDO_API_URL: string
    X_PENDO_INTEGRATION_KEY: string

    // Host
    CLOUD_PROVIDER_DRIVER_HOST: string
    CLOUD_PROVIDER_DRIVER_INTERNAL_HOST: string
    AGENT_HOST: string
    AES_KEY_32: string
    AES_IV_16: string

    // AWS S3 Bucket config.
    AWS_S3_REGION: string
    AWS_S3_BUCKET: string
    AWS_S3_ACCESS_KEY_ID: string
    AWS_S3_SECRET_ACCESS_KEY: string

    // Discovery URL
    DISCOVERY_API_URI: string

    // EXCHANGERATE API URL
    EXCHANGERATE_API_URL: string

    // GCP
    GOOGLE_EXCHANGE_RATE_DATASET: string
    GOOGLE_EXCHANGE_RATE_TABLE: string
  }
}
