export class SpecificProviderLineItemWhereArgs {
  apiType?: string

  filterIntegrationIds?: number[]

  customFilterBuilder?: string // pass a function to build the custom filter

  ignoreOrgFilter?: boolean
}
