import { Logger } from '@nestjs/common'
import { google as googleapis } from 'googleapis'
import { GCP_API_SCOPES } from '@common/enums/gcp-api-scopes.enum'
import { GcpConfigsInterface } from '@common/interfaces/gcp-configs.interface'
import { RecommendationPriority } from '@generated/prisma-nestjs-graphql/prisma/recommendation-priority.enum'
import { PermissionType } from '../common/enums/permission-type.enum';

const logger = new Logger('GcpUtils')

const PROJECT_PERMISSIONS = [
  'recommender.usageCommitmentRecommendations.update',
  'recommender.computeAddressIdleResourceRecommendations.update',
  'recommender.computeDiskIdleResourceRecommendations.update',
  'recommender.computeImageIdleResourceRecommendations.update',
  'recommender.computeInstanceGroupManagerMachineTypeRecommendations.update',
  'recommender.computeInstanceIdleResourceRecommendations.update',
  'recommender.computeInstanceMachineTypeRecommendations.update',
  'recommender.iamPolicyRecommendations.update',
  'cloudasset.assets.exportResource',
  'container.clusters.list',
]

const SCHEDULING_PERMISSIONS = [
  'compute.instances.get',
  'compute.instances.start',
  'compute.instances.stop',
]

const AUTOMATION_PERMISSIONS = [
  ...SCHEDULING_PERMISSIONS,
  'compute.instances.update',
  'compute.instances.setMachineType',
  'compute.instances.delete',
]

const ORG_PERMISSIONS = [
  ...PROJECT_PERMISSIONS,
  'billing.accounts.get',
  'billing.resourceAssociations.list',
  'resourcemanager.folders.get',
  'resourcemanager.folders.list',
  'resourcemanager.organizations.get',
  'resourcemanager.projects.list',
  'resourcemanager.projects.get',
  'compute.commitments.list',
]

const SERVICES = [
  'compute.googleapis.com',
  'cloudasset.googleapis.com',
  'recommender.googleapis.com',
]

namespace GcpUtils {
  /**
   *
   * @param allResources
   * @param targetResourceName
   * @param targetGcpResourceType: instances,
   */
  export const filterResourceByUsers = (
    allResources: any[],
    targetResourceName: string,
    targetGcpResourceType: string,
  ) => {
    return allResources.filter((resource) => {
      // DO I NEED ZONE TO FILTER? NAME UNIQUE?
      // Current is correct. Need furthur research
      try {
        const variant = resource?.variant as any

        // users mean instance who uses volume
        const users = variant.users
        for (const u of users) {
          const resourceName = u.split('/').slice(-2)[1]
          const gcpResourceType = u.split('/').slice(-2)[0]
          if (
            gcpResourceType === targetGcpResourceType &&
            resourceName === targetResourceName
          )
            return true
        }
      } catch (e) {
        return false
      }
    })
  }

  export const getImageFromLink = (link: string) => {
    // EXAMPLES: https://www.googleapis.com/compute/v1/projects/ubuntu-os-cloud/global/images/ubuntu-1804-bionic-v20220712
    const re = /projects\/(.{1,100}?)\/(.{1,100}?)\/images\/(.{1,200}$)/
    try {
      const res = re.exec(link)
      return {
        os: res[1],
        name: res[3],
      }
    } catch (e) {
      return {
        os: null,
        name: null,
      }
    }
  }

  export const buildGcpTable = (variant: GcpConfigsInterface): string => {
    const billingAccountId = variant.billingAccountId.split('-').join('_')
    const billingProjectId = variant.billingProjectId || variant.projectId
    const datasetName = variant.datasetName
    const table = `gcp_billing_export_resource_v1_${billingAccountId}`
    return `${billingProjectId}.${datasetName}.${table}`
  }

  export const buildProjectionCost = (
    // Default in GCP. If units field not provided, default 0
    units: string = '0',
    nanos: number,
    currency = 'USD',
  ): number => {
    //TODO: REVIEW THIS
    //TODO: Should currency be considered in this function?
    try {
      // TODO: Default should not be 0
      return Math.abs(parseInt(units) + nanos * Math.pow(10, -9) || 0)
    } catch (e) {
      logger.error(`Build cost projection failed:`, e)
      return 0
    }
  }

  export const getRecommendationPriority = (
    originalPriority: string,
  ): RecommendationPriority => {
    try {
      const GcpRecommendationPriorityMap = {
        P1: RecommendationPriority.HIGH,
        P2: RecommendationPriority.HIGH,
        P3: RecommendationPriority.MEDIUM,
        P4: RecommendationPriority.LOW,
      }
      return GcpRecommendationPriorityMap[originalPriority]
    } catch (e) {
      return RecommendationPriority.LOW
    }
  }

  export const GoogleAPIAuth = (credentials) => {
    return new googleapis.auth.GoogleAuth({
      scopes: [GCP_API_SCOPES.CLOUD_PLATFORM],
      credentials: credentials as any,
    })
  }

  export const getCeMachineTypeName = (vmMachineType: string) => {
    return vmMachineType?.split('/').slice(-1)[0] ?? ''
  }

  export const buildScriptToEnableApi = (projectIds: string[]): string => {
    return `
  projectList="${projectIds.join(',')}"
  serviceList="${SERVICES.join(',')}"

  IFS=',' read -r -a projectListAR <<< "$projectList"
  IFS=',' read -r -a serviceListAR <<< "$serviceList"

  retry() {
    local n=0
    until [ "$n" -ge 3 ]; do
      gcloud services enable --project="$1" "$2" && break
      n=$((n+1))
      echo "[WARN] Retrying $2 for project $1 in 5 seconds... (Attempt $n)"
      sleep 5
    done
  }

  for project in "\${projectListAR[@]}"; do
    echo "[INFO] Enabling services for project: \$project"
    for service in "\${serviceListAR[@]}"; do
      echo "  → Enabling \$service"
      retry "\${project}" "\${service}"
      if [[ $? -ne 0 ]]; then
        echo "[ERROR] ❌ Failed to enable \$service for \$project"
      fi
    done
    echo "[DONE] ✅ All services enabled for \$project"
  done
  `
  }

  export const buildScriptToGrantPermission = (
    serviceAccount: string,
    organizationId?: string,
    projectIds?: string[],
    permissionType: PermissionType = PermissionType.BASIC,
  ): string => {
    const isOrgLevel = Boolean(organizationId)

    const rolePermissions = isOrgLevel
      ? {
          [PermissionType.BASIC]: ORG_PERMISSIONS,
          [PermissionType.SCHEDULER]: [...ORG_PERMISSIONS, ...SCHEDULING_PERMISSIONS],
          [PermissionType.AUTOMATION]: [...ORG_PERMISSIONS, ...AUTOMATION_PERMISSIONS],
        }
      : {
          [PermissionType.BASIC]: PROJECT_PERMISSIONS,
          [PermissionType.SCHEDULER]: [...PROJECT_PERMISSIONS, ...SCHEDULING_PERMISSIONS],
          [PermissionType.AUTOMATION]: [...PROJECT_PERMISSIONS, ...AUTOMATION_PERMISSIONS],
        }

    const permissions = rolePermissions[permissionType]

    if (isOrgLevel) {
      return buildOrgPermissionScript(serviceAccount, organizationId!, permissions.join(','))
    } else if (projectIds?.length) {
      return buildProjectPermissionScript(serviceAccount, projectIds, permissions.join(','))
    } else {
      return `echo "[ERROR] Invalid input: No org or project IDs provided."`
    }
  }

  const buildOrgPermissionScript = (
  serviceAccount: string,
  organizationId: string,
  permissions: string
): string => {
  return `
ORG_ID="${organizationId}"
ROLE_ID="CloudVerseRole"
PERMISSIONS="${permissions}"

echo "[INFO] Checking if custom org role exists..."
ROLE_INFO=$(gcloud iam roles describe $ROLE_ID --organization=$ORG_ID 2>&1)

if echo "$ROLE_INFO" | grep -q "deleted: true"; then
  echo "[INFO] Restoring deleted role..."
  gcloud iam roles undelete $ROLE_ID --organization=$ORG_ID
elif echo "$ROLE_INFO" | grep -q "NOT_FOUND"; then
  echo "[INFO] Creating new custom role..."
  gcloud iam roles create $ROLE_ID \\
    --organization=$ORG_ID \\
    --title="CloudVerseRole" \\
    --description="Org-level access for CloudVerse" \\
    --permissions="resourcemanager.projects.get"
fi

echo "[INFO] Updating role permissions..."
gcloud iam roles update $ROLE_ID \\
  --organization=$ORG_ID \\
  --add-permissions="$PERMISSIONS"

echo "[INFO] Granting roles to service account..."
for role in roles/viewer roles/bigquery.resourceViewer organizations/$ORG_ID/roles/$ROLE_ID; do
  gcloud organizations add-iam-policy-binding $ORG_ID \\
    --member="serviceAccount:${serviceAccount}" \\
    --role="$role"
done

echo "[DONE] ✅ Org role setup complete."
`
  }

  const buildProjectPermissionScript = (
  serviceAccount: string,
  projectIds: string[],
  permissions: string
): string => {
  const projects = projectIds.join(',');
  const services = SERVICES.join(',');

  return `projectList="${projects}"
serviceList="${services}"
IFS=',' read -r -a projectListAR <<< "$projectList"
IFS=',' read -r -a serviceListAR <<< "$serviceList"

retry() {
  local n=0
  until [ "$n" -ge 3 ]; do
    gcloud services enable --project="$1" "$2" && break
    n=$((n+1))
    echo "Retrying $2 in 5 seconds... ($n)"
    sleep 5
  done
}

for project in "\${projectListAR[@]}"; do
  echo ":spanner: Setting project: \$project"
  gcloud config set project "\${project}"

  echo "Enabling required services..."
  for service in "\${serviceListAR[@]}"; do
    echo "→ Enabling \$service"
    retry "\${project}" "\${service}"
    sleep 2  # Throttle to avoid rate limits
  done

  ROLE_NAME="CloudVerseProjectRole"
  echo "Checking custom role: \$ROLE_NAME"
  ROLE_INFO=$(gcloud iam roles describe \$ROLE_NAME --project="\${project}" 2>&1)

  if echo "\$ROLE_INFO" | grep -q "deleted: true"; then
    echo "Undeleting previously deleted role..."
    gcloud iam roles undelete \$ROLE_NAME --project="\${project}"
  elif echo "\$ROLE_INFO" | grep -q "NOT_FOUND"; then
    echo "Creating new custom role..."
    gcloud iam roles create \$ROLE_NAME \\
      --project="\${project}" \\
      --title="CloudVerseProjectRole" \\
      --description="Access to project-level data." \\
      --permissions="resourcemanager.projects.get"
    sleep 2
  fi

  echo "Updating custom role permissions..."
  gcloud iam roles update \$ROLE_NAME \\
    --project="\${project}" \\
    --add-permissions=${permissions}

  echo "Adding IAM bindings for service account..."
  for role in roles/viewer projects/\${project}/roles/CloudVerseProjectRole; do
    gcloud projects add-iam-policy-binding "\${project}" \\
      --member="serviceAccount:${serviceAccount}" \\
      --role="\$role" \\
      --condition=None
  done

  echo "Completed setup for project: \$project"
  echo "--------------------------------------------"
done`;
  };
}

export default GcpUtils