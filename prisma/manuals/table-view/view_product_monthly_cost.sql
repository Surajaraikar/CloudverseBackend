DROP VIEW IF EXISTS view_product_monthly_cost;

CREATE VIEW view_product_monthly_cost AS
WITH
    tax (pid, amount, date) AS (
        WITH
            tax AS (
                SELECT ptcca."perspectiveId", SUM(ptcca."amountInUsd"), cca.date
                FROM cloud_provider_driver.common_cost_allocation cca
                    JOIN cloud_provider_driver.perspective_to_common_cost_allocation ptcca ON ptcca."commonCostAllocationId" = cca.id
                    JOIN platform_iam."CommonService" cs ON cs."type" = 'TAX'
                    AND cs.id = cca."commonServiceId"
                WHERE
                    ptcca."isDeleted" = FALSE
                    AND cca."isDeleted" = FALSE
                GROUP BY
                    ptcca."perspectiveId",
                    cca.date
            )
        SELECT "perspectiveId", SUM(SUM), date
        FROM tax
        GROUP BY
            "perspectiveId",
            date
    ),
    cost_monthly AS (
        SELECT
            t1."orgId" AS org_id,
            t1."productId" AS product_id,
            t1.month_year AS date,
            t1.cost AS total_cost,
            t1.ondemand_cost AS ondemand_cost
        FROM (
                SELECT
                    cdbp."orgId", cdbp."productId", (
                        DATE_TRUNC('MONTH', cdbp."date")
                    ) AS month_year, SUM(cdbp."onDemandCostInUsd") AS "cost", COALESCE(
                        SUM(cdbp."onDemandCostInUsd"), 0
                    ) AS "ondemand_cost"
                FROM cloud_provider_driver.cost_daily_by_product cdbp
                WHERE
                    TRUE
                GROUP BY
                    cdbp."orgId", cdbp."productId", month_year
                ORDER BY cdbp."productId", month_year
            ) AS t1
    )
SELECT COALESCE(t.amount, 0) AS tax, cm.*
FROM cost_monthly cm
    LEFT JOIN tax t ON t.pid = cm.product_id
    AND t.date = cm.date;