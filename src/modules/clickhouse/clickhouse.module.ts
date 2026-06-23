import { Global, Module } from '@nestjs/common';
import { ClickHouseService } from './clickhouse.service';
import { ConfigModule } from '@nestjs/config';

@Global()
@Module({
    imports: [ConfigModule],
    providers: [ClickHouseService],
    exports: [ClickHouseService],
})
export class ClickHouseModule {}
