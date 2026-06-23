/// <reference types="node" />
import {
  BaseExternalAccountClient,
  Compute,
  GlobalOptions,
  GoogleAuth,
  JWT,
  OAuth2Client,
  UserRefreshClient,
} from 'googleapis-common'

export interface Options extends GlobalOptions {
  version: 'v1'
}
interface StandardParameters {
  /**
   * Auth client or API Key for the request
   */
  auth?:
    | string
    | OAuth2Client
    | JWT
    | Compute
    | UserRefreshClient
    | BaseExternalAccountClient
    | GoogleAuth
  /**
   * V1 error format.
   */
  '$.xgafv'?: string
  /**
   * OAuth access token.
   */
  access_token?: string
  /**
   * Data format for response.
   */
  alt?: string
  /**
   * JSONP
   */
  callback?: string
  /**
   * Selector specifying which fields to include in a partial response.
   */
  fields?: string
  /**
   * API key. Your API key identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.
   */
  key?: string
  /**
   * OAuth 2.0 token for the current user.
   */
  oauth_token?: string
  /**
   * Returns response with indentations and line breaks.
   */
  prettyPrint?: boolean
  /**
   * Available to use for quota purposes for server-side applications. Can be any arbitrary string assigned to a user, but should not exceed 40 characters.
   */
  quotaUser?: string
  /**
   * Legacy upload protocol for media (e.g. "media", "multipart").
   */
  uploadType?: string
  /**
   * Upload protocol for media (e.g. "raw", "multipart").
   */
  upload_protocol?: string
}
/**
 * Contains metadata about how much money a recommendation can save or incur.
 */
export interface Schema$GoogleCloudRecommenderV1CostProjection {
  /**
   * An approximate projection on amount saved or amount incurred. Negative cost units indicate cost savings and positive cost units indicate increase. See google.type.Money documentation for positive/negative units. A user's permissions may affect whether the cost is computed using list prices or custom contract prices.
   */
  cost?: Schema$GoogleTypeMoney
  /**
   * Duration for which this cost applies.
   */
  duration?: string | null
}
/**
 * Contains the impact a recommendation can have for a given category.
 */
export interface Schema$GoogleCloudRecommenderV1Impact {
  /**
   * Category that is being targeted.
   */
  category?: string | null
  /**
   * Use with CategoryType.COST
   */
  costProjection?: Schema$GoogleCloudRecommenderV1CostProjection
  /**
   * Use with CategoryType.SECURITY
   */
  securityProjection?: Schema$GoogleCloudRecommenderV1SecurityProjection
}
/**
 * An insight along with the information used to derive the insight. The insight may have associated recommendations as well.
 */
export interface Schema$GoogleCloudRecommenderV1Insight {
  /**
   * Recommendations derived from this insight.
   */
  associatedRecommendations?: Schema$GoogleCloudRecommenderV1InsightRecommendationReference[]
  /**
   * Category being targeted by the insight.
   */
  category?: string | null
  /**
   * A struct of custom fields to explain the insight. Example: "grantedPermissionsCount": "1000"
   */
  content?: {
    [key: string]: any
  } | null
  /**
   * Free-form human readable summary in English. The maximum length is 500 characters.
   */
  description?: string | null
  /**
   * Fingerprint of the Insight. Provides optimistic locking when updating states.
   */
  etag?: string | null
  /**
   * Insight subtype. Insight content schema will be stable for a given subtype.
   */
  insightSubtype?: string | null
  /**
   * Timestamp of the latest data used to generate the insight.
   */
  lastRefreshTime?: string | null
  /**
   * Name of the insight.
   */
  name?: string | null
  /**
   * Observation period that led to the insight. The source data used to generate the insight ends at last_refresh_time and begins at (last_refresh_time - observation_period).
   */
  observationPeriod?: string | null
  /**
   * Insight's severity.
   */
  severity?: string | null
  /**
   * Information state and metadata.
   */
  stateInfo?: Schema$GoogleCloudRecommenderV1InsightStateInfo
  /**
   * Fully qualified resource names that this insight is targeting.
   */
  targetResources?: string[] | null
}
/**
 * Reference to an associated recommendation.
 */
export interface Schema$GoogleCloudRecommenderV1InsightRecommendationReference {
  /**
   * Recommendation resource name, e.g. projects/[PROJECT_NUMBER]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]/recommendations/[RECOMMENDATION_ID]
   */
  recommendation?: string | null
}
/**
 * Information related to insight state.
 */
export interface Schema$GoogleCloudRecommenderV1InsightStateInfo {
  /**
   * Insight state.
   */
  state?: string | null
  /**
   * A map of metadata for the state, provided by user or automations systems.
   */
  stateMetadata?: {
    [key: string]: string
  } | null
}
/**
 * Configuration for an InsightType.
 */
export interface Schema$GoogleCloudRecommenderV1InsightTypeConfig {
  /**
   * Allows clients to store small amounts of arbitrary data. Annotations must follow the Kubernetes syntax. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.
   */
  annotations?: {
    [key: string]: string
  } | null
  /**
   * A user-settable field to provide a human-readable name to be used in user interfaces.
   */
  displayName?: string | null
  /**
   * Fingerprint of the InsightTypeConfig. Provides optimistic locking when updating.
   */
  etag?: string | null
  /**
   * InsightTypeGenerationConfig which configures the generation of insights for this insight type.
   */
  insightTypeGenerationConfig?: Schema$GoogleCloudRecommenderV1InsightTypeGenerationConfig
  /**
   * Name of insight type config. Eg, projects/[PROJECT_NUMBER]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]/config
   */
  name?: string | null
  /**
   * Output only. Immutable. The revision ID of the config. A new revision is committed whenever the config is changed in any way. The format is an 8-character hexadecimal string.
   */
  revisionId?: string | null
  /**
   * Last time when the config was updated.
   */
  updateTime?: string | null
}
/**
 * A configuration to customize the generation of insights. Eg, customizing the lookback period considered when generating a insight.
 */
export interface Schema$GoogleCloudRecommenderV1InsightTypeGenerationConfig {
  /**
   * Parameters for this InsightTypeGenerationConfig. These configs can be used by or are applied to all subtypes.
   */
  params?: {
    [key: string]: any
  } | null
}
/**
 * Response to the `ListInsights` method.
 */
export interface Schema$GoogleCloudRecommenderV1ListInsightsResponse {
  /**
   * The set of insights for the `parent` resource.
   */
  insights?: Schema$GoogleCloudRecommenderV1Insight[]
  /**
   * A token that can be used to request the next page of results. This field is empty if there are no additional results.
   */
  nextPageToken?: string | null
}
/**
 * Response to the `ListRecommendations` method.
 */
export interface Schema$GoogleCloudRecommenderV1ListRecommendationsResponse {
  /**
   * A token that can be used to request the next page of results. This field is empty if there are no additional results.
   */
  nextPageToken?: string | null
  /**
   * The set of recommendations for the `parent` resource.
   */
  recommendations?: Schema$GoogleCloudRecommenderV1Recommendation[]
}
/**
 * Request for the `MarkInsightAccepted` method.
 */
export interface Schema$GoogleCloudRecommenderV1MarkInsightAcceptedRequest {
  /**
   * Required. Fingerprint of the Insight. Provides optimistic locking.
   */
  etag?: string | null
  /**
   * Optional. State properties user wish to include with this state. Full replace of the current state_metadata.
   */
  stateMetadata?: {
    [key: string]: string
  } | null
}
/**
 * Request for the `MarkRecommendationClaimed` Method.
 */
export interface Schema$GoogleCloudRecommenderV1MarkRecommendationClaimedRequest {
  /**
   * Required. Fingerprint of the Recommendation. Provides optimistic locking.
   */
  etag?: string | null
  /**
   * State properties to include with this state. Overwrites any existing `state_metadata`. Keys must match the regex `/^a-z0-9{0,62\}$/`. Values must match the regex `/^[a-zA-Z0-9_./-]{0,255\}$/`.
   */
  stateMetadata?: {
    [key: string]: string
  } | null
}
/**
 * Request for the `MarkRecommendationFailed` Method.
 */
export interface Schema$GoogleCloudRecommenderV1MarkRecommendationFailedRequest {
  /**
   * Required. Fingerprint of the Recommendation. Provides optimistic locking.
   */
  etag?: string | null
  /**
   * State properties to include with this state. Overwrites any existing `state_metadata`. Keys must match the regex `/^a-z0-9{0,62\}$/`. Values must match the regex `/^[a-zA-Z0-9_./-]{0,255\}$/`.
   */
  stateMetadata?: {
    [key: string]: string
  } | null
}
/**
 * Request for the `MarkRecommendationSucceeded` Method.
 */
export interface Schema$GoogleCloudRecommenderV1MarkRecommendationSucceededRequest {
  /**
   * Required. Fingerprint of the Recommendation. Provides optimistic locking.
   */
  etag?: string | null
  /**
   * State properties to include with this state. Overwrites any existing `state_metadata`. Keys must match the regex `/^a-z0-9{0,62\}$/`. Values must match the regex `/^[a-zA-Z0-9_./-]{0,255\}$/`.
   */
  stateMetadata?: {
    [key: string]: string
  } | null
}
/**
 * Contains an operation for a resource loosely based on the JSON-PATCH format with support for: * Custom filters for describing partial array patch. * Extended path values for describing nested arrays. * Custom fields for describing the resource for which the operation is being described. * Allows extension to custom operations not natively supported by RFC6902. See https://tools.ietf.org/html/rfc6902 for details on the original RFC.
 */
export interface Schema$GoogleCloudRecommenderV1Operation {
  /**
   * Type of this operation. Contains one of 'add', 'remove', 'replace', 'move', 'copy', 'test' and custom operations. This field is case-insensitive and always populated.
   */
  action?: string | null
  /**
   * Path to the target field being operated on. If the operation is at the resource level, then path should be "/". This field is always populated.
   */
  path?: string | null
  /**
   * Set of filters to apply if `path` refers to array elements or nested array elements in order to narrow down to a single unique element that is being tested/modified. This is intended to be an exact match per filter. To perform advanced matching, use path_value_matchers. * Example: ``` { "/versions/x/name" : "it-123" "/versions/x/targetSize/percent": 20 \} ``` * Example: ``` { "/bindings/x/role": "roles/owner" "/bindings/x/condition" : null \} ``` * Example: ``` { "/bindings/x/role": "roles/owner" "/bindings/x/members/x" : ["x@example.com", "y@example.com"] \} ``` When both path_filters and path_value_matchers are set, an implicit AND must be performed.
   */
  pathFilters?: {
    [key: string]: any
  } | null
  /**
   * Similar to path_filters, this contains set of filters to apply if `path` field refers to array elements. This is meant to support value matching beyond exact match. To perform exact match, use path_filters. When both path_filters and path_value_matchers are set, an implicit AND must be performed.
   */
  pathValueMatchers?: {
    [key: string]: Schema$GoogleCloudRecommenderV1ValueMatcher
  } | null
  /**
   * Contains the fully qualified resource name. This field is always populated. ex: //cloudresourcemanager.googleapis.com/projects/foo.
   */
  resource?: string | null
  /**
   * Type of GCP resource being modified/tested. This field is always populated. Example: cloudresourcemanager.googleapis.com/Project, compute.googleapis.com/Instance
   */
  resourceType?: string | null
  /**
   * Can be set with action 'copy' or 'move' to indicate the source field within resource or source_resource, ignored if provided for other operation types.
   */
  sourcePath?: string | null
  /**
   * Can be set with action 'copy' to copy resource configuration across different resources of the same type. Example: A resource clone can be done via action = 'copy', path = "/", from = "/", source_resource = and resource_name = . This field is empty for all other values of `action`.
   */
  sourceResource?: string | null
  /**
   * Value for the `path` field. Will be set for actions:'add'/'replace'. Maybe set for action: 'test'. Either this or `value_matcher` will be set for 'test' operation. An exact match must be performed.
   */
  value?: any | null
  /**
   * Can be set for action 'test' for advanced matching for the value of 'path' field. Either this or `value` will be set for 'test' operation.
   */
  valueMatcher?: Schema$GoogleCloudRecommenderV1ValueMatcher
}
/**
 * Group of operations that need to be performed atomically.
 */
export interface Schema$GoogleCloudRecommenderV1OperationGroup {
  /**
   * List of operations across one or more resources that belong to this group. Loosely based on RFC6902 and should be performed in the order they appear.
   */
  operations?: Schema$GoogleCloudRecommenderV1Operation[]
}
/**
 * A recommendation along with a suggested action. E.g., a rightsizing recommendation for an underutilized VM, IAM role recommendations, etc
 */
export interface Schema$GoogleCloudRecommenderV1Recommendation {
  /**
   * Optional set of additional impact that this recommendation may have when trying to optimize for the primary category. These may be positive or negative.
   */
  additionalImpact?: Schema$GoogleCloudRecommenderV1Impact[]
  /**
   * Insights that led to this recommendation.
   */
  associatedInsights?: Schema$GoogleCloudRecommenderV1RecommendationInsightReference[]
  /**
   * Content of the recommendation describing recommended changes to resources.
   */
  content?: Schema$GoogleCloudRecommenderV1RecommendationContent
  /**
   * Free-form human readable summary in English. The maximum length is 500 characters.
   */
  description?: string | null
  /**
   * Fingerprint of the Recommendation. Provides optimistic locking when updating states.
   */
  etag?: string | null
  /**
   * Last time this recommendation was refreshed by the system that created it in the first place.
   */
  lastRefreshTime?: string | null
  /**
   * Name of recommendation.
   */
  name?: string | null
  /**
   * The primary impact that this recommendation can have while trying to optimize for one category.
   */
  primaryImpact?: Schema$GoogleCloudRecommenderV1Impact
  /**
   * Recommendation's priority.
   */
  priority?: string | null
  /**
   * Contains an identifier for a subtype of recommendations produced for the same recommender. Subtype is a function of content and impact, meaning a new subtype might be added when significant changes to `content` or `primary_impact.category` are introduced. See the Recommenders section to see a list of subtypes for a given Recommender. Examples: For recommender = "google.iam.policy.Recommender", recommender_subtype can be one of "REMOVE_ROLE"/"REPLACE_ROLE"
   */
  recommenderSubtype?: string | null
  /**
   * Information for state. Contains state and metadata.
   */
  stateInfo?: Schema$GoogleCloudRecommenderV1RecommendationStateInfo
  /**
   * Corresponds to a mutually exclusive group ID within a recommender. A non-empty ID indicates that the recommendation belongs to a mutually exclusive group. This means that only one recommendation within the group is suggested to be applied.
   */
  xorGroupId?: string | null
}
/**
 * Contains what resources are changing and how they are changing.
 */
export interface Schema$GoogleCloudRecommenderV1RecommendationContent {
  /**
   * Operations to one or more Google Cloud resources grouped in such a way that, all operations within one group are expected to be performed atomically and in an order.
   */
  operationGroups?: Schema$GoogleCloudRecommenderV1OperationGroup[]
  /**
   * Condensed overview information about the recommendation.
   */
  overview?: {
    [key: string]: any
  } | null
}
/**
 * Reference to an associated insight.
 */
export interface Schema$GoogleCloudRecommenderV1RecommendationInsightReference {
  /**
   * Insight resource name, e.g. projects/[PROJECT_NUMBER]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]/insights/[INSIGHT_ID]
   */
  insight?: string | null
}
/**
 * Information for state. Contains state and metadata.
 */
export interface Schema$GoogleCloudRecommenderV1RecommendationStateInfo {
  /**
   * The state of the recommendation, Eg ACTIVE, SUCCEEDED, FAILED.
   */
  state?: string | null
  /**
   * A map of metadata for the state, provided by user or automations systems.
   */
  stateMetadata?: {
    [key: string]: string
  } | null
}
/**
 * Configuration for a Recommender.
 */
export interface Schema$GoogleCloudRecommenderV1RecommenderConfig {
  /**
   * Allows clients to store small amounts of arbitrary data. Annotations must follow the Kubernetes syntax. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.
   */
  annotations?: {
    [key: string]: string
  } | null
  /**
   * A user-settable field to provide a human-readable name to be used in user interfaces.
   */
  displayName?: string | null
  /**
   * Fingerprint of the RecommenderConfig. Provides optimistic locking when updating.
   */
  etag?: string | null
  /**
   * Name of recommender config. Eg, projects/[PROJECT_NUMBER]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]/config
   */
  name?: string | null
  /**
   * RecommenderGenerationConfig which configures the Generation of recommendations for this recommender.
   */
  recommenderGenerationConfig?: Schema$GoogleCloudRecommenderV1RecommenderGenerationConfig
  /**
   * Output only. Immutable. The revision ID of the config. A new revision is committed whenever the config is changed in any way. The format is an 8-character hexadecimal string.
   */
  revisionId?: string | null
  /**
   * Last time when the config was updated.
   */
  updateTime?: string | null
}
/**
 * A Configuration to customize the generation of recommendations. Eg, customizing the lookback period considered when generating a recommendation.
 */
export interface Schema$GoogleCloudRecommenderV1RecommenderGenerationConfig {
  /**
   * Parameters for this RecommenderGenerationConfig. These configs can be used by or are applied to all subtypes.
   */
  params?: {
    [key: string]: any
  } | null
}
/**
 * Contains various ways of describing the impact on Security.
 */
export interface Schema$GoogleCloudRecommenderV1SecurityProjection {
  /**
   * Additional security impact details that is provided by the recommender.
   */
  details?: {
    [key: string]: any
  } | null
}
/**
 * Contains various matching options for values for a GCP resource field.
 */
export interface Schema$GoogleCloudRecommenderV1ValueMatcher {
  /**
   * To be used for full regex matching. The regular expression is using the Google RE2 syntax (https://github.com/google/re2/wiki/Syntax), so to be used with RE2::FullMatch
   */
  matchesPattern?: string | null
}
/**
 * Represents an amount of money with its currency type.
 */
export interface Schema$GoogleTypeMoney {
  /**
   * The three-letter currency code defined in ISO 4217.
   */
  currencyCode?: string | null
  /**
   * Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.
   */
  nanos?: number | null
  /**
   * The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.
   */
  units?: string | null
}
export interface Params$Resource$Billingaccounts$Locations$Insighttypes$Insights$Get
  extends StandardParameters {
  /**
   * Required. Name of the insight.
   */
  name?: string
}
export interface Params$Resource$Billingaccounts$Locations$Insighttypes$Insights$List
  extends StandardParameters {
  /**
   * Optional. Filter expression to restrict the insights returned. Supported filter fields: * `stateInfo.state` * `insightSubtype` * `severity` Examples: * `stateInfo.state = ACTIVE OR stateInfo.state = DISMISSED` * `insightSubtype = PERMISSIONS_USAGE` * `severity = CRITICAL OR severity = HIGH` * `stateInfo.state = ACTIVE AND (severity = CRITICAL OR severity = HIGH)` (These expressions are based on the filter language described at https://google.aip.dev/160)
   */
  filter?: string
  /**
   * Optional. The maximum number of results to return from this request. Non-positive values are ignored. If not specified, the server will determine the number of results to return.
   */
  pageSize?: number
  /**
   * Optional. If present, retrieves the next batch of results from the preceding call to this method. `page_token` must be the value of `next_page_token` from the previous response. The values of other method parameters must be identical to those in the previous call.
   */
  pageToken?: string
  /**
   * Required. The container resource on which to execute the request. Acceptable formats: * `projects/[PROJECT_NUMBER]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]` * `projects/[PROJECT_ID]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]` * `billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]` * `folders/[FOLDER_ID]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]` * `organizations/[ORGANIZATION_ID]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]` LOCATION here refers to GCP Locations: https://cloud.google.com/about/locations/ INSIGHT_TYPE_ID refers to supported insight types: https://cloud.google.com/recommender/docs/insights/insight-types.
   */
  parent?: string
}
export interface Params$Resource$Billingaccounts$Locations$Insighttypes$Insights$Markaccepted
  extends StandardParameters {
  /**
   * Required. Name of the insight.
   */
  name?: string
  /**
   * Request body metadata
   */
  requestBody?: Schema$GoogleCloudRecommenderV1MarkInsightAcceptedRequest
}
export interface Params$Resource$Billingaccounts$Locations$Recommenders$Recommendations$Get
  extends StandardParameters {
  /**
   * Required. Name of the recommendation.
   */
  name?: string
}
export interface Params$Resource$Billingaccounts$Locations$Recommenders$Recommendations$List
  extends StandardParameters {
  /**
   * Filter expression to restrict the recommendations returned. Supported filter fields: * `state_info.state` * `recommenderSubtype` * `priority` Examples: * `stateInfo.state = ACTIVE OR stateInfo.state = DISMISSED` * `recommenderSubtype = REMOVE_ROLE OR recommenderSubtype = REPLACE_ROLE` * `priority = P1 OR priority = P2` * `stateInfo.state = ACTIVE AND (priority = P1 OR priority = P2)` (These expressions are based on the filter language described at https://google.aip.dev/160)
   */
  filter?: string
  /**
   * Optional. The maximum number of results to return from this request. Non-positive values are ignored. If not specified, the server will determine the number of results to return.
   */
  pageSize?: number
  /**
   * Optional. If present, retrieves the next batch of results from the preceding call to this method. `page_token` must be the value of `next_page_token` from the previous response. The values of other method parameters must be identical to those in the previous call.
   */
  pageToken?: string
  /**
   * Required. The container resource on which to execute the request. Acceptable formats: * `projects/[PROJECT_NUMBER]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]` * `projects/[PROJECT_ID]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]` * `billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]` * `folders/[FOLDER_ID]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]` * `organizations/[ORGANIZATION_ID]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]` LOCATION here refers to GCP Locations: https://cloud.google.com/about/locations/ RECOMMENDER_ID refers to supported recommenders: https://cloud.google.com/recommender/docs/recommenders.
   */
  parent?: string
}
export interface Params$Resource$Billingaccounts$Locations$Recommenders$Recommendations$Markclaimed
  extends StandardParameters {
  /**
   * Required. Name of the recommendation.
   */
  name?: string
  /**
   * Request body metadata
   */
  requestBody?: Schema$GoogleCloudRecommenderV1MarkRecommendationClaimedRequest
}
export interface Params$Resource$Billingaccounts$Locations$Recommenders$Recommendations$Markfailed
  extends StandardParameters {
  /**
   * Required. Name of the recommendation.
   */
  name?: string
  /**
   * Request body metadata
   */
  requestBody?: Schema$GoogleCloudRecommenderV1MarkRecommendationFailedRequest
}
export interface Params$Resource$Billingaccounts$Locations$Recommenders$Recommendations$Marksucceeded
  extends StandardParameters {
  /**
   * Required. Name of the recommendation.
   */
  name?: string
  /**
   * Request body metadata
   */
  requestBody?: Schema$GoogleCloudRecommenderV1MarkRecommendationSucceededRequest
}
export interface Params$Resource$Folders$Locations$Insighttypes$Insights$Get
  extends StandardParameters {
  /**
   * Required. Name of the insight.
   */
  name?: string
}
export interface Params$Resource$Folders$Locations$Insighttypes$Insights$List
  extends StandardParameters {
  /**
   * Optional. Filter expression to restrict the insights returned. Supported filter fields: * `stateInfo.state` * `insightSubtype` * `severity` Examples: * `stateInfo.state = ACTIVE OR stateInfo.state = DISMISSED` * `insightSubtype = PERMISSIONS_USAGE` * `severity = CRITICAL OR severity = HIGH` * `stateInfo.state = ACTIVE AND (severity = CRITICAL OR severity = HIGH)` (These expressions are based on the filter language described at https://google.aip.dev/160)
   */
  filter?: string
  /**
   * Optional. The maximum number of results to return from this request. Non-positive values are ignored. If not specified, the server will determine the number of results to return.
   */
  pageSize?: number
  /**
   * Optional. If present, retrieves the next batch of results from the preceding call to this method. `page_token` must be the value of `next_page_token` from the previous response. The values of other method parameters must be identical to those in the previous call.
   */
  pageToken?: string
  /**
   * Required. The container resource on which to execute the request. Acceptable formats: * `projects/[PROJECT_NUMBER]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]` * `projects/[PROJECT_ID]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]` * `billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]` * `folders/[FOLDER_ID]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]` * `organizations/[ORGANIZATION_ID]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]` LOCATION here refers to GCP Locations: https://cloud.google.com/about/locations/ INSIGHT_TYPE_ID refers to supported insight types: https://cloud.google.com/recommender/docs/insights/insight-types.
   */
  parent?: string
}
export interface Params$Resource$Folders$Locations$Insighttypes$Insights$Markaccepted
  extends StandardParameters {
  /**
   * Required. Name of the insight.
   */
  name?: string
  /**
   * Request body metadata
   */
  requestBody?: Schema$GoogleCloudRecommenderV1MarkInsightAcceptedRequest
}
export interface Params$Resource$Folders$Locations$Recommenders$Recommendations$Get
  extends StandardParameters {
  /**
   * Required. Name of the recommendation.
   */
  name?: string
}
export interface Params$Resource$Folders$Locations$Recommenders$Recommendations$List
  extends StandardParameters {
  /**
   * Filter expression to restrict the recommendations returned. Supported filter fields: * `state_info.state` * `recommenderSubtype` * `priority` Examples: * `stateInfo.state = ACTIVE OR stateInfo.state = DISMISSED` * `recommenderSubtype = REMOVE_ROLE OR recommenderSubtype = REPLACE_ROLE` * `priority = P1 OR priority = P2` * `stateInfo.state = ACTIVE AND (priority = P1 OR priority = P2)` (These expressions are based on the filter language described at https://google.aip.dev/160)
   */
  filter?: string
  /**
   * Optional. The maximum number of results to return from this request. Non-positive values are ignored. If not specified, the server will determine the number of results to return.
   */
  pageSize?: number
  /**
   * Optional. If present, retrieves the next batch of results from the preceding call to this method. `page_token` must be the value of `next_page_token` from the previous response. The values of other method parameters must be identical to those in the previous call.
   */
  pageToken?: string
  /**
   * Required. The container resource on which to execute the request. Acceptable formats: * `projects/[PROJECT_NUMBER]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]` * `projects/[PROJECT_ID]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]` * `billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]` * `folders/[FOLDER_ID]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]` * `organizations/[ORGANIZATION_ID]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]` LOCATION here refers to GCP Locations: https://cloud.google.com/about/locations/ RECOMMENDER_ID refers to supported recommenders: https://cloud.google.com/recommender/docs/recommenders.
   */
  parent?: string
}
export interface Params$Resource$Folders$Locations$Recommenders$Recommendations$Markclaimed
  extends StandardParameters {
  /**
   * Required. Name of the recommendation.
   */
  name?: string
  /**
   * Request body metadata
   */
  requestBody?: Schema$GoogleCloudRecommenderV1MarkRecommendationClaimedRequest
}
export interface Params$Resource$Folders$Locations$Recommenders$Recommendations$Markfailed
  extends StandardParameters {
  /**
   * Required. Name of the recommendation.
   */
  name?: string
  /**
   * Request body metadata
   */
  requestBody?: Schema$GoogleCloudRecommenderV1MarkRecommendationFailedRequest
}
export interface Params$Resource$Folders$Locations$Recommenders$Recommendations$Marksucceeded
  extends StandardParameters {
  /**
   * Required. Name of the recommendation.
   */
  name?: string
  /**
   * Request body metadata
   */
  requestBody?: Schema$GoogleCloudRecommenderV1MarkRecommendationSucceededRequest
}
export interface Params$Resource$Organizations$Locations$Insighttypes$Getconfig
  extends StandardParameters {
  /**
   * Required. Name of the InsightTypeConfig to get. Acceptable formats: * `projects/[PROJECT_NUMBER]/locations/global/recommenders/[INSIGHT_TYPE_ID]/config` * `projects/[PROJECT_ID]/locations/global/recommenders/[INSIGHT_TYPE_ID]/config` * `organizations/[ORGANIZATION_ID]/locations/global/recommenders/[INSIGHT_TYPE_ID]/config`
   */
  name?: string
}
export interface Params$Resource$Organizations$Locations$Insighttypes$Updateconfig
  extends StandardParameters {
  /**
   * Name of insight type config. Eg, projects/[PROJECT_NUMBER]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]/config
   */
  name?: string
  /**
   * The list of fields to be updated.
   */
  updateMask?: string
  /**
   * If true, validate the request and preview the change, but do not actually update it.
   */
  validateOnly?: boolean
  /**
   * Request body metadata
   */
  requestBody?: Schema$GoogleCloudRecommenderV1InsightTypeConfig
}
export interface Params$Resource$Organizations$Locations$Insighttypes$Insights$Get
  extends StandardParameters {
  /**
   * Required. Name of the insight.
   */
  name?: string
}
export interface Params$Resource$Organizations$Locations$Insighttypes$Insights$List
  extends StandardParameters {
  /**
   * Optional. Filter expression to restrict the insights returned. Supported filter fields: * `stateInfo.state` * `insightSubtype` * `severity` Examples: * `stateInfo.state = ACTIVE OR stateInfo.state = DISMISSED` * `insightSubtype = PERMISSIONS_USAGE` * `severity = CRITICAL OR severity = HIGH` * `stateInfo.state = ACTIVE AND (severity = CRITICAL OR severity = HIGH)` (These expressions are based on the filter language described at https://google.aip.dev/160)
   */
  filter?: string
  /**
   * Optional. The maximum number of results to return from this request. Non-positive values are ignored. If not specified, the server will determine the number of results to return.
   */
  pageSize?: number
  /**
   * Optional. If present, retrieves the next batch of results from the preceding call to this method. `page_token` must be the value of `next_page_token` from the previous response. The values of other method parameters must be identical to those in the previous call.
   */
  pageToken?: string
  /**
   * Required. The container resource on which to execute the request. Acceptable formats: * `projects/[PROJECT_NUMBER]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]` * `projects/[PROJECT_ID]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]` * `billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]` * `folders/[FOLDER_ID]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]` * `organizations/[ORGANIZATION_ID]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]` LOCATION here refers to GCP Locations: https://cloud.google.com/about/locations/ INSIGHT_TYPE_ID refers to supported insight types: https://cloud.google.com/recommender/docs/insights/insight-types.
   */
  parent?: string
}
export interface Params$Resource$Organizations$Locations$Insighttypes$Insights$Markaccepted
  extends StandardParameters {
  /**
   * Required. Name of the insight.
   */
  name?: string
  /**
   * Request body metadata
   */
  requestBody?: Schema$GoogleCloudRecommenderV1MarkInsightAcceptedRequest
}
export interface Params$Resource$Organizations$Locations$Recommenders$Getconfig
  extends StandardParameters {
  /**
   * Required. Name of the Recommendation Config to get. Acceptable formats: * `projects/[PROJECT_NUMBER]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]/config` * `projects/[PROJECT_ID]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]/config` * `organizations/[ORGANIZATION_ID]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]/config`
   */
  name?: string
}
export interface Params$Resource$Organizations$Locations$Recommenders$Updateconfig
  extends StandardParameters {
  /**
   * Name of recommender config. Eg, projects/[PROJECT_NUMBER]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]/config
   */
  name?: string
  /**
   * The list of fields to be updated.
   */
  updateMask?: string
  /**
   * If true, validate the request and preview the change, but do not actually update it.
   */
  validateOnly?: boolean
  /**
   * Request body metadata
   */
  requestBody?: Schema$GoogleCloudRecommenderV1RecommenderConfig
}
export interface Params$Resource$Organizations$Locations$Recommenders$Recommendations$Get
  extends StandardParameters {
  /**
   * Required. Name of the recommendation.
   */
  name?: string
}
export interface Params$Resource$Organizations$Locations$Recommenders$Recommendations$List
  extends StandardParameters {
  /**
   * Filter expression to restrict the recommendations returned. Supported filter fields: * `state_info.state` * `recommenderSubtype` * `priority` Examples: * `stateInfo.state = ACTIVE OR stateInfo.state = DISMISSED` * `recommenderSubtype = REMOVE_ROLE OR recommenderSubtype = REPLACE_ROLE` * `priority = P1 OR priority = P2` * `stateInfo.state = ACTIVE AND (priority = P1 OR priority = P2)` (These expressions are based on the filter language described at https://google.aip.dev/160)
   */
  filter?: string
  /**
   * Optional. The maximum number of results to return from this request. Non-positive values are ignored. If not specified, the server will determine the number of results to return.
   */
  pageSize?: number
  /**
   * Optional. If present, retrieves the next batch of results from the preceding call to this method. `page_token` must be the value of `next_page_token` from the previous response. The values of other method parameters must be identical to those in the previous call.
   */
  pageToken?: string
  /**
   * Required. The container resource on which to execute the request. Acceptable formats: * `projects/[PROJECT_NUMBER]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]` * `projects/[PROJECT_ID]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]` * `billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]` * `folders/[FOLDER_ID]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]` * `organizations/[ORGANIZATION_ID]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]` LOCATION here refers to GCP Locations: https://cloud.google.com/about/locations/ RECOMMENDER_ID refers to supported recommenders: https://cloud.google.com/recommender/docs/recommenders.
   */
  parent?: string
}
export interface Params$Resource$Organizations$Locations$Recommenders$Recommendations$Markclaimed
  extends StandardParameters {
  /**
   * Required. Name of the recommendation.
   */
  name?: string
  /**
   * Request body metadata
   */
  requestBody?: Schema$GoogleCloudRecommenderV1MarkRecommendationClaimedRequest
}
export interface Params$Resource$Organizations$Locations$Recommenders$Recommendations$Markfailed
  extends StandardParameters {
  /**
   * Required. Name of the recommendation.
   */
  name?: string
  /**
   * Request body metadata
   */
  requestBody?: Schema$GoogleCloudRecommenderV1MarkRecommendationFailedRequest
}
export interface Params$Resource$Organizations$Locations$Recommenders$Recommendations$Marksucceeded
  extends StandardParameters {
  /**
   * Required. Name of the recommendation.
   */
  name?: string
  /**
   * Request body metadata
   */
  requestBody?: Schema$GoogleCloudRecommenderV1MarkRecommendationSucceededRequest
}
export interface Params$Resource$Projects$Locations$Insighttypes$Getconfig
  extends StandardParameters {
  /**
   * Required. Name of the InsightTypeConfig to get. Acceptable formats: * `projects/[PROJECT_NUMBER]/locations/global/recommenders/[INSIGHT_TYPE_ID]/config` * `projects/[PROJECT_ID]/locations/global/recommenders/[INSIGHT_TYPE_ID]/config` * `organizations/[ORGANIZATION_ID]/locations/global/recommenders/[INSIGHT_TYPE_ID]/config`
   */
  name?: string
}
export interface Params$Resource$Projects$Locations$Insighttypes$Updateconfig
  extends StandardParameters {
  /**
   * Name of insight type config. Eg, projects/[PROJECT_NUMBER]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]/config
   */
  name?: string
  /**
   * The list of fields to be updated.
   */
  updateMask?: string
  /**
   * If true, validate the request and preview the change, but do not actually update it.
   */
  validateOnly?: boolean
  /**
   * Request body metadata
   */
  requestBody?: Schema$GoogleCloudRecommenderV1InsightTypeConfig
}
export interface Params$Resource$Projects$Locations$Insighttypes$Insights$Get
  extends StandardParameters {
  /**
   * Required. Name of the insight.
   */
  name?: string
}
export interface Params$Resource$Projects$Locations$Insighttypes$Insights$List
  extends StandardParameters {
  /**
   * Optional. Filter expression to restrict the insights returned. Supported filter fields: * `stateInfo.state` * `insightSubtype` * `severity` Examples: * `stateInfo.state = ACTIVE OR stateInfo.state = DISMISSED` * `insightSubtype = PERMISSIONS_USAGE` * `severity = CRITICAL OR severity = HIGH` * `stateInfo.state = ACTIVE AND (severity = CRITICAL OR severity = HIGH)` (These expressions are based on the filter language described at https://google.aip.dev/160)
   */
  filter?: string
  /**
   * Optional. The maximum number of results to return from this request. Non-positive values are ignored. If not specified, the server will determine the number of results to return.
   */
  pageSize?: number
  /**
   * Optional. If present, retrieves the next batch of results from the preceding call to this method. `page_token` must be the value of `next_page_token` from the previous response. The values of other method parameters must be identical to those in the previous call.
   */
  pageToken?: string
  /**
   * Required. The container resource on which to execute the request. Acceptable formats: * `projects/[PROJECT_NUMBER]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]` * `projects/[PROJECT_ID]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]` * `billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]` * `folders/[FOLDER_ID]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]` * `organizations/[ORGANIZATION_ID]/locations/[LOCATION]/insightTypes/[INSIGHT_TYPE_ID]` LOCATION here refers to GCP Locations: https://cloud.google.com/about/locations/ INSIGHT_TYPE_ID refers to supported insight types: https://cloud.google.com/recommender/docs/insights/insight-types.
   */
  parent?: string
}
export interface Params$Resource$Projects$Locations$Insighttypes$Insights$Markaccepted
  extends StandardParameters {
  /**
   * Required. Name of the insight.
   */
  name?: string
  /**
   * Request body metadata
   */
  requestBody?: Schema$GoogleCloudRecommenderV1MarkInsightAcceptedRequest
}
export interface Params$Resource$Projects$Locations$Recommenders$Getconfig
  extends StandardParameters {
  /**
   * Required. Name of the Recommendation Config to get. Acceptable formats: * `projects/[PROJECT_NUMBER]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]/config` * `projects/[PROJECT_ID]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]/config` * `organizations/[ORGANIZATION_ID]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]/config`
   */
  name?: string
}
export interface Params$Resource$Projects$Locations$Recommenders$Updateconfig
  extends StandardParameters {
  /**
   * Name of recommender config. Eg, projects/[PROJECT_NUMBER]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]/config
   */
  name?: string
  /**
   * The list of fields to be updated.
   */
  updateMask?: string
  /**
   * If true, validate the request and preview the change, but do not actually update it.
   */
  validateOnly?: boolean
  /**
   * Request body metadata
   */
  requestBody?: Schema$GoogleCloudRecommenderV1RecommenderConfig
}
export interface Params$Resource$Projects$Locations$Recommenders$Recommendations$Get
  extends StandardParameters {
  /**
   * Required. Name of the recommendation.
   */
  name?: string
}
export interface Params$Resource$Projects$Locations$Recommenders$Recommendations$List
  extends StandardParameters {
  /**
   * Filter expression to restrict the recommendations returned. Supported filter fields: * `state_info.state` * `recommenderSubtype` * `priority` Examples: * `stateInfo.state = ACTIVE OR stateInfo.state = DISMISSED` * `recommenderSubtype = REMOVE_ROLE OR recommenderSubtype = REPLACE_ROLE` * `priority = P1 OR priority = P2` * `stateInfo.state = ACTIVE AND (priority = P1 OR priority = P2)` (These expressions are based on the filter language described at https://google.aip.dev/160)
   */
  filter?: string
  /**
   * Optional. The maximum number of results to return from this request. Non-positive values are ignored. If not specified, the server will determine the number of results to return.
   */
  pageSize?: number
  /**
   * Optional. If present, retrieves the next batch of results from the preceding call to this method. `page_token` must be the value of `next_page_token` from the previous response. The values of other method parameters must be identical to those in the previous call.
   */
  pageToken?: string
  /**
   * Required. The container resource on which to execute the request. Acceptable formats: * `projects/[PROJECT_NUMBER]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]` * `projects/[PROJECT_ID]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]` * `billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]` * `folders/[FOLDER_ID]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]` * `organizations/[ORGANIZATION_ID]/locations/[LOCATION]/recommenders/[RECOMMENDER_ID]` LOCATION here refers to GCP Locations: https://cloud.google.com/about/locations/ RECOMMENDER_ID refers to supported recommenders: https://cloud.google.com/recommender/docs/recommenders.
   */
  parent?: string
}
export interface Params$Resource$Projects$Locations$Recommenders$Recommendations$Markclaimed
  extends StandardParameters {
  /**
   * Required. Name of the recommendation.
   */
  name?: string
  /**
   * Request body metadata
   */
  requestBody?: Schema$GoogleCloudRecommenderV1MarkRecommendationClaimedRequest
}
export interface Params$Resource$Projects$Locations$Recommenders$Recommendations$Markfailed
  extends StandardParameters {
  /**
   * Required. Name of the recommendation.
   */
  name?: string
  /**
   * Request body metadata
   */
  requestBody?: Schema$GoogleCloudRecommenderV1MarkRecommendationFailedRequest
}
export interface Params$Resource$Projects$Locations$Recommenders$Recommendations$Marksucceeded
  extends StandardParameters {
  /**
   * Required. Name of the recommendation.
   */
  name?: string
  /**
   * Request body metadata
   */
  requestBody?: Schema$GoogleCloudRecommenderV1MarkRecommendationSucceededRequest
}
export {}
