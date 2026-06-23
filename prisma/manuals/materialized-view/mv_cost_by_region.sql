DROP MATERIALIZED VIEW IF EXISTS cloud_provider_driver.mv_cost_by_region;

CREATE MATERIALIZED VIEW cloud_provider_driver.mv_cost_by_region AS
WITH
  sub_integration AS (
    SELECT
      soam."integrationId",
      soam."orgId"
    FROM
      cloud_provider_driver.sub_org_account_mapping soam
  ),
  resource AS (
    SELECT
      i.id AS "integrationId",
      i."orgId",
      rd."cloudId",
      COALESCE(rd."regionId", 'REST') AS region_id,
      rd."resourceState"
    FROM
      cloud_provider_driver.resource_data rd
      JOIN cloud_provider_driver.job_info ji ON rd."jobInfoId" = ji.id
      JOIN cloud_provider_driver.integration i ON i.id = ji."integrationId"
    WHERE
      i."isDeleted" = FALSE
      AND rd."isDeleted" = FALSE
  ),
  cost_by_integration AS (
    SELECT
      r."integrationId",
      r.region_id,
      r."resourceState",
      r."orgId",
      COUNT(*)
    FROM
      resource r
    GROUP BY
      r."integrationId",
      r."orgId",
      r.region_id,
      r."resourceState"
  ),
  org_cost AS (
    SELECT
      cbi."orgId" AS org_id,
      cbi.region_id,
      SUM(cbi.count) AS COUNT,
      cbi."resourceState" AS status,
      0 AS total_cost
    FROM
      cost_by_integration cbi
    GROUP BY
      org_id,
      region_id,
      status
  ),
  sub_org_cost AS (
    SELECT
      si."orgId" AS org_id,
      cbi.region_id,
      SUM(cbi.count) AS COUNT,
      cbi."resourceState" AS status,
      0 AS total_cost
    FROM
      sub_integration si
      LEFT JOIN cost_by_integration cbi ON cbi."integrationId" = si."integrationId"
    GROUP BY
      si."orgId",
      cbi.region_id,
      status
  )
SELECT
  *
FROM
  org_cost
UNION ALL
SELECT
  *
FROM
  sub_org_cost;

CREATE INDEX mv_cost_by_region_org_id_idx ON cloud_provider_driver.mv_cost_by_region (org_id);
