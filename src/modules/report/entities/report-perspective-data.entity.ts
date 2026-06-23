import {
  ReportSnapshotOrganizationalPerspective,
  ReportSnapshotPerspectiveEntity,
} from '@prisma/client'

export type ReportPerspectiveEntityData = Omit<
  ReportSnapshotPerspectiveEntity,
  'id' | 'createdAt' | 'updatedAt' | 'isDeleted'
>

export type ReportOrganizationalPerspectiveData = Omit<
  ReportSnapshotOrganizationalPerspective,
  'id' | 'createdAt' | 'updatedAt' | 'isDeleted'
>
