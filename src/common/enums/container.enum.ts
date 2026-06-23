export enum TitleClusterCardOverview {
  TOTAL_CSP = 'totalCsp',
  TOTAL_ACCOUNTS = 'totalAccounts',
  TOTAL_CLUSTERS = 'totalClusters',
  TOTAL_NODES = 'totalNodes',
}

export enum DisplayNameClusterCardOverview {
  TOTAL_CLOUD_PROVIDERS = 'Cloud Providers',
  TOTAL_CLOUD_ACCOUNTS = 'Cloud Accounts',
  TOTAL_CLUSTERS = 'Clusters',
  TOTAL_NODES = 'Nodes',
}

export enum TitlePVCardOverview {
  TOTAL_PV = 'totalPV',
  TOTAL_PV_BOUND = 'totalPVBound',
  TOTAL_PV_UNBOUND = 'totalPVUnbound',
  TOTAL_PV_COST = 'totalCost',
}

export enum DisplayNamePVOverview {
  TOTAL_PV = 'Total PVs',
  TOTAL_PV_BOUND = 'Bound',
  TOTAL_PV_UNBOUND = 'Unbound',
  TOTAL_PV_COST = 'Total Cost',
}

export enum TitlePVCsCardOverview {
  TOTAL_PVC = 'totalPVC',
  TOTAL_PVC_CLAIM = 'totalPVClaim',
  TOTAL_PVC_UNCLAIM = 'totalPVCUnClaim',
}

export enum DisplayNamePVCsOverview {
  TOTAL_PVC = 'Total PVCs',
  TOTAL_PVC_CLAIM = 'Claim',
  TOTAL_PVC_UNCLAIM = 'UnClaim',
}

export enum TitleNodeCardOverview {
  TOTAL_NODES = 'totalNodes',
  ACROSS_CLUSTERS = 'acrossClusters',
  TOTAL_ON_DEMAND = 'totalOnDemand',
  TOTAL_SPOT = 'totalSpot',
  TOTAL_RESERVED = 'totalReserved',
}

export enum DisplayNameNodeCardOverview {
  TOTAL_NODES = 'Total Nodes',
  ACROSS_CLUSTERS = 'Across Clusters',
  TOTAL_ON_DEMAND = 'On-Demand',
  TOTAL_SPOT = 'Spot',
  TOTAL_RESERVED = 'Reserved',
}

export enum TitleNodeCostOverview {
  COST_ON_DEMAND = 'costOnDemand',
  COST_SPOT = 'costSpot',
  COST_RESERVED = 'costReserved',
}

export enum DisplayNameNodeCostOverview {
  COST_ON_DEMAND = 'On-Demand',
  COST_SPOT = 'Spot',
  COST_RESERVED = 'Reserved',
}

export enum ContainerType {
  POD = 'POD',
  NAMESPACE = 'NAMESPACE',
  PV = 'PERSISTENTVOLUME',
  PVC = 'PERSISTENTVOLUMECLAIM',
}
