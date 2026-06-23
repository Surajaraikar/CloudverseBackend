-- CreateTable
CREATE TABLE "looker_report" (
    "id" SERIAL NOT NULL,
    "orgId" INTEGER NOT NULL,
    "folderId" TEXT NOT NULL,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "looker_report_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "looker_dashboard" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "orgId" INTEGER NOT NULL,
    "folderId" TEXT NOT NULL,
    "dashboardId" TEXT NOT NULL,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdBy" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "lastRunAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "category" TEXT,
    "type" TEXT NOT NULL DEFAULT 'TEMPLATE',

    CONSTRAINT "looker_dashboard_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "looker_schedule" (
    "id" SERIAL NOT NULL,
    "dashboardId" TEXT NOT NULL,
    "scheduleId" TEXT NOT NULL,
    "frequency" JSONB NOT NULL DEFAULT '{}',
    "expiryDate" TIMESTAMP(3),
    "emails" TEXT[],
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "looker_schedule_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "looker_report_id_key" ON "looker_report"("id");

-- CreateIndex
CREATE UNIQUE INDEX "looker_report_orgId_key" ON "looker_report"("orgId");

-- CreateIndex
CREATE UNIQUE INDEX "looker_report_folderId_key" ON "looker_report"("folderId");

-- CreateIndex
CREATE UNIQUE INDEX "looker_dashboard_id_key" ON "looker_dashboard"("id");

-- CreateIndex
CREATE UNIQUE INDEX "looker_dashboard_dashboardId_key" ON "looker_dashboard"("dashboardId");

-- CreateIndex
CREATE UNIQUE INDEX "looker_dashboard_orgId_folderId_dashboardId_key" ON "looker_dashboard"("orgId", "folderId", "dashboardId");

-- CreateIndex
CREATE UNIQUE INDEX "looker_schedule_id_key" ON "looker_schedule"("id");

-- CreateIndex
CREATE UNIQUE INDEX "looker_schedule_scheduleId_dashboardId_key" ON "looker_schedule"("scheduleId", "dashboardId");

-- AddForeignKey
ALTER TABLE "looker_dashboard" ADD CONSTRAINT "looker_dashboard_folderId_fkey" FOREIGN KEY ("folderId") REFERENCES "looker_report"("folderId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "looker_schedule" ADD CONSTRAINT "looker_schedule_dashboardId_fkey" FOREIGN KEY ("dashboardId") REFERENCES "looker_dashboard"("dashboardId") ON DELETE RESTRICT ON UPDATE CASCADE;
