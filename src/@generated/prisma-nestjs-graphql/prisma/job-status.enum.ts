import { registerEnumType } from '@nestjs/graphql';

export enum JobStatus {
    IN_PROGRESS = "IN_PROGRESS",
    SUCCESS = "SUCCESS",
    ERROR = "ERROR",
    UNFINISHED = "UNFINISHED",
    NOT_AVAILABLE = "NOT_AVAILABLE"
}


registerEnumType(JobStatus, { name: 'JobStatus', description: undefined })
