-- Create a view to combine:
-- CommonService
-- Savings Allocation
-- Credit and Discount
DROP VIEW IF EXISTS view_financial_allocation;

CREATE VIEW view_financial_allocation AS
SELECT
  ptcca.id AS "configId",
  ptcca."perspectiveId",
  cs."name",
  ptcca."amountInUsd" AS cost,
  'COMMON_COST' AS "type",
  'USD' AS curency,
  cca.date
FROM
  platform_iam."CommonService" cs
  LEFT JOIN cloud_provider_driver.common_cost_allocation cca ON cs.id = cca."commonServiceId"
  LEFT JOIN cloud_provider_driver.perspective_to_common_cost_allocation ptcca ON ptcca."commonCostAllocationId" = cca.id
WHERE
  cca."isDeleted" = FALSE
  AND cs."isDeleted" = FALSE
UNION ALL
SELECT
  sam.id AS "configId",
  sam."perspectiveId",
  'Reserved Instances and Savings Plans' AS "name",
  COALESCE(
    CASE
      WHEN (sam."allocatedUnit" = 'AMOUNT') THEN sam."allocatedValue"
      ELSE saving_cost_table."totalNetSavings" * sam."allocatedValue" / 100
    END,
    0
  ) AS cost,
  'SAVINGS' AS "type",
  'USD' AS curency,
  sam.date
FROM
  cloud_provider_driver.savings_allocation_monthly sam
  LEFT JOIN platform_iam."Product" p ON sam."perspectiveId" = p.id
  LEFT JOIN (
    SELECT
      sum(temp."totalNetSavings") AS "totalNetSavings",
      temp.first_date_of_month,
      temp."orgId"
    FROM
      (
        SELECT
          COALESCE(SUM(spu."netSavings"), 0) AS "totalNetSavings",
          date_trunc ('MONTH', spu.date) AS first_date_of_month,
          i."orgId"
        FROM
          cloud_provider_driver.savings_plan AS sp
          LEFT JOIN cloud_provider_driver.savings_plan_utilization_daily AS spu ON sp.id = spu."savingsPlanId"
          LEFT JOIN cloud_provider_driver.integration AS i ON sp."integrationId" = i.id
        WHERE
          sp."isDeleted" = FALSE
          AND i."isDeleted" = FALSE
        GROUP BY
          first_date_of_month,
          i."orgId"
        UNION
        SELECT
          COALESCE(SUM(rud."netSavings"), 0) AS "totalNetSavings",
          date_trunc ('MONTH', rud.date) AS first_date_of_month,
          i."orgId"
        FROM
          cloud_provider_driver.reservation AS r
          LEFT JOIN cloud_provider_driver.reservations_utilization_daily AS rud ON r.id = rud."reservationId"
          LEFT JOIN cloud_provider_driver.integration AS i ON r."integrationId" = i.id
        WHERE
          r."isDeleted" = FALSE
          AND i."isDeleted" = FALSE
        GROUP BY
          first_date_of_month,
          i."orgId"
      ) temp
    GROUP BY
      temp.first_date_of_month,
      temp."orgId"
  ) saving_cost_table ON sam.date = saving_cost_table.first_date_of_month
  AND p."organizationId" = saving_cost_table."orgId"
UNION ALL
SELECT
  cdc.id AS "configId",
  cdc."perspectiveId",
  cd.name AS "name",
  cdc."amountInUsd" AS cost,
  'CREDIT_DISCOUNT' AS "type",
  'USD' AS curency,
  cdc.date
FROM
  cloud_provider_driver.credit_discount cd
  LEFT JOIN cloud_provider_driver.credit_discount_config cdc ON cdc."creditDiscountId" = cd.id;
