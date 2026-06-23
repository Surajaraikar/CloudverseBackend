CREATE VIEW cloud_provider_driver.view_combined_report_looker_data AS
WITH report_instances AS (
    SELECT
        ri.*,
        ROW_NUMBER() OVER (PARTITION BY ri."reportId" ORDER BY ri."createdAt" DESC) AS row_num
    FROM
        cloud_provider_driver.report_instance ri
)
SELECT
    rd.id,
    rd."orgId",
    rd."name",
    rd.category::TEXT,
    'OFF_THE_SHELF' AS "type",
    rd."createdAt",
    rd."lastRun" AS "lastRunAt",
    rd."isDeleted",
    CASE WHEN ri."createdAt" IS NOT NULL THEN TRUE ELSE FALSE END AS "hasReportInstances"
FROM
    cloud_provider_driver.report_definition rd
LEFT JOIN
    report_instances ri ON rd.id = ri."reportId" AND ri.row_num = 1
UNION
SELECT
	ld. "dashboardId"::INTEGER AS "id",
	ld. "orgId",
	ld.title,
	ld.category::TEXT,
	'CUSTOM_REPORT' AS "type",
	ld. "createdAt",
	ld. "lastRunAt",
	ld. "isDeleted",
	FALSE AS "hasReportInstances"
FROM
	cloud_provider_driver.looker_dashboard ld
WHERE
	ld."isUsedForUI" != TRUE
ORDER BY
	"createdAt" DESC;
