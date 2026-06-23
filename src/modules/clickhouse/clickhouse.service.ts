import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, ClickHouseClient } from '@clickhouse/client';
import type { ClickHouseSettings } from '@clickhouse/client-common';
import { Config, ClickHouseConfig } from '../../configs/configuration';

@Injectable()
export class ClickHouseService implements OnModuleInit, OnModuleDestroy {
    private client: ClickHouseClient;

    constructor(private configService: ConfigService<Config>) {}

    onModuleInit() {
        const clickhouseConfig=this.configService.get<ClickHouseConfig>('clickhouse');

        if (!clickhouseConfig?.host) {
            console.warn('ClickHouse configuration is missing. Skipping connection.');
            return;
        }

        const url=`http://${clickhouseConfig.host}:${clickhouseConfig.port}`;

        const requestTimeoutMs=Number(process.env.CLICKHOUSE_REQUEST_TIMEOUT_MS) || 60000;

        this.client=createClient({
            url,
            username: clickhouseConfig.user||'default',
            password: clickhouseConfig.password||'',
            database: clickhouseConfig.database||'default',
            request_timeout: requestTimeoutMs,
        });
    }

    async onModuleDestroy() {
        if (this.client) {
            await this.client.close();
        }
    }

    getClient(): ClickHouseClient {
        return this.client;
    }

    async query(
        query: string,
        params?: Record<string, unknown>,
        settings?: ClickHouseSettings,
    ): Promise<any> {
        if (!this.client) {
            throw new Error('ClickHouse client is not initialized');
        }
        const resultSet=await this.client.query({
            query,
            format: 'JSONEachRow',
            query_params: params,
            clickhouse_settings: settings,
        });
        return resultSet.json();
    }
}
