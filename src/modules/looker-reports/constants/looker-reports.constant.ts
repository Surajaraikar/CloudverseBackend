export const DATA_TRANSFER_DASHBOARD_IDS = {
  AWS: '364',
  AZURE: '365',
  GCP: '366',
}

export const LOOKER_PERMISSIONS = [
  'access_data',
  'see_lookml_dashboards',
  'see_looks',
  'see_user_dashboards',
  'download_without_limit',
  'schedule_look_emails',
  'schedule_external_look_emails',
  'see_drill_overlay',
  'explore',
  'create_table_calculations',
  'create_custom_fields',
  'can_create_forecast',
  'clear_cache_refresh',
]

export const LOOKER_ERROR_MESSAGE = {
  LOOKER_REPORT_NOT_FOUND: 'Looker report not found',
  LOOKER_DASHBOARD_NOT_FOUND: 'Looker dashboard not found',
  FAILED_TO_GET_LOOKER_DASHBOARDS: 'Failed to get Looker dashboards',
  FAILED_TO_GET_DETAIL_LOOKER_DASHBOARD:
    'Failed to get detail Looker dashboard',
  FAILED_TO_DOWNLOAD_LOOKER_DASHBOARD: 'Failed to download Looker dashboard',
  FAILED_TO_CREATE_LOOKER_DASHBOARD_SCHEDULE:
    'Failed to create Looker dashboard schedule',
  FAILED_TO_DELETE_LOOKER_DASHBOARD: 'Failed to delete Looker dashboard',
  COULD_NOT_CREATE_A_SCHEDULED_PLAN_FOR_DASHBOARD:
    'Could not create a scheduled plan for dashboard',
  COULD_NOT_GET_DASHBOARD_ELEMENTS_FOR_DASHBOARD:
    'Could not get dashboard elements for dashboard',
  COULD_NOT_GET_QUERY_FOR_DASHBOARD: 'Could not get query for dashboard',
  COULD_NOT_CREATE_A_RENDER_TASK_FOR_DASHBOARD:
    'Could not create a render task for dashboard',
  COULD_NOT_GET_RENDER_TASK_BINARY_DATA_FOR_DASHBOARD:
    'Could not get render task binary data for dashboard',
  FAILED_TO_GET_DATA_TRANSFER_DASHBOARDS:
    'Failed to get data transfer dashboards',
}
