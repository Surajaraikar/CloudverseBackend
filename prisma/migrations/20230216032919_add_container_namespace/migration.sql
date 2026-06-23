-- CreateTable
CREATE TABLE "container_namespace" (
    "id" SERIAL NOT NULL,
    "cloudId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "containerId" INTEGER,
    "resourceCreatedTime" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "variant" TEXT NOT NULL,

    CONSTRAINT "container_namespace_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "container_namespace_id_key" ON "container_namespace"("id");

-- AddForeignKey
ALTER TABLE "container_namespace" ADD CONSTRAINT "container_namespace_containerId_fkey" FOREIGN KEY ("containerId") REFERENCES "container"("id") ON DELETE SET NULL ON UPDATE CASCADE;
