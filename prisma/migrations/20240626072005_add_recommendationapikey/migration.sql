-- CreateTable
CREATE TABLE "recommendation_apikey" (
    "id" SERIAL NOT NULL,
    "orgId" INTEGER NOT NULL,
    "apiKey" TEXT NOT NULL,

    CONSTRAINT "recommendation_apikey_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "recommendation_apikey_id_key" ON "recommendation_apikey"("id");
