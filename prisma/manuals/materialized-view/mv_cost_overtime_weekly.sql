CREATE MATERIALIZED VIEW cloud_provider_driver.mv_cost_overtime_weekly as
select sum(line_item_unblended_cost)                      as "cost",
       acau.line_item_currency_code                       as "currency",
       date_trunc('week', acau.line_item_usage_start_date) as "date",
       acau."orgId",
       acau.provider::TEXT                                as "provider"
from cloud_provider_driver.aws_cost_and_usage acau
group by acau.line_item_currency_code,
         date_trunc('week', acau.line_item_usage_start_date),
         acau."orgId", acau.provider

UNION ALL

select sum(gcau.cost)                           as "cost",
       gcau.currency,
       date_trunc('week', gcau."usageStartTime") as "date",
       gcau."orgId",
       'GCP'::TEXT                              as "provider"
from cloud_provider_driver.gcp_cost_and_usage gcau
group by gcau.currency, date_trunc('week', gcau."usageStartTime"), gcau."orgId"

UNION ALL

select sum(azcau."costInBillingCurrency") as "cost",
       azcau."billingCurrencyCode"        as "currency",
       date_trunc('week', azcau.date)      as "date",
       azcau."orgId",
       'AZURE'::TEXT                      as "provider"
from cloud_provider_driver.azure_cost_and_usage azcau
group by azcau."billingCurrencyCode", date_trunc('week', azcau.date), azcau."orgId"

UNION ALL

select sum(cb.amount)             as "cost",
       cb."currencyUnit"          as "currency",
       date_trunc('week', cb.date) as "date",
       i."orgId",
       i.provider::TEXT           as "provider"
from cloud_provider_driver.cost_billing cb
         left join cloud_provider_driver.job_info ji
                   on cb."jobInfoId" = ji.id
         left join cloud_provider_driver.integration i
                   on ji."integrationId" = i.id
where NOT EXISTS (select 1
                  from cloud_provider_driver.integration i2
                  where (i2."curConfig" is not null or i2.provider = 'GCP')
                    and i2."orgId" = i."orgId"
                    and i2.provider = i.provider)
group by cb."currencyUnit", date_trunc('week', cb.date), i.provider, i."orgId";

create unique index idx_mv_cost_overtime_weekly_unique
on cloud_provider_driver.mv_cost_overtime_weekly("orgId", provider, date, currency);