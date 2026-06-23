export enum PROMISE_STATUS {
  FULFILLED = 'fulfilled',
  REJECTED = 'rejected',
}

export enum COMPARISON_UNIT {
  PREVIOUS_DAY = 'previous_day',
  PREVIOUS_MONTH = 'previous_month',
}

export enum AWS_SEARCH_STRING {
  API = 'API',
  DATA_TRANSFER = 'Data Transfer',
  S3 = 'S3',
}

export enum EXCLUDED_AWS_SERVICE_NAME {
  S3 = 'Amazon Simple Storage Service',
}

export enum ENV_DEPLOY {
  LOCAL = 'local',
}

export enum HttpStatusCode {
  OK = 200,
  Created = 201,
  Accepted = 202,
  NoContent = 204,
  MovedPermanently = 301,
  Found = 302,
  BadRequest = 400,
  Unauthorized = 401,
  Forbidden = 403,
  NotFound = 404,
  InternalServerError = 500,
  NotImplemented = 501,
  BadGateway = 502,
  ServiceUnavailable = 503,
  GatewayTimeout = 504,
}
