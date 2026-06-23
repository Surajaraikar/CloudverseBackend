# Reserved Instance Recommendation System - Changes and Test Documentation

## 1. Overview
This document outlines the changes made to the Reserved Instance (RI) recommendation system, including architectural changes, test results, and deployment guidelines.

## 2. Changes Implemented

### 2.1 Schema Changes
- Added `@@schema("cloud_provider_driver")` to all models
- Updated view definition for `viewFinancialAllocation`
- Added proper type definitions for RI-related DTOs

### 2.2 Service Layer Changes
- Enhanced `ReservationService` with improved type safety
- Added support for:
  - Reservation listing with pagination
  - Utilization overtime summary
  - Reservation summary statistics

### 2.3 Input Types
```typescript
// Reservation List Input
interface ReservationListInput {
  fromDate: Date
  toDate: Date
  skip: number
  take: number
  isFetchAll: boolean
  orderBy: ReservationOrderBy[]
  filter?: RiSummaryFilter
}

// Utilization Input
interface ReservationUtilizationInput {
  period: DateRange
  filter?: RiSummaryFilter
  granularity: ReportGranularityType
}

// Summary Input
interface RiSummaryArg {
  period: DateRange
  filter?: RiSummaryFilter
}
```

## 3. Test Results

### 3.1 Test Coverage
```
src/modules/reservation      |    65.9 |       66 |   34.48 |   64.84 |
 reservation.resolver.ts     |   66.66 |      100 |   14.28 |    64.7 |
 reservation.service.ts      |   65.62 |       66 |   53.33 |   64.89 |
```

### 3.2 Test Cases
1. Reservation List
   - Returns paginated list of reservations
   - Handles filtering by provider, service, and instance type
   - Supports sorting and pagination

2. Utilization Summary
   - Calculates utilization metrics over time
   - Supports different granularity levels (monthly)
   - Handles provider-specific filtering

3. Reservation Summary
   - Provides aggregated reservation statistics
   - Supports date range filtering
   - Handles provider-specific data

### 3.3 Test Environment
- Node.js with increased memory allocation (8GB)
- Test database with sample data
- Redis cache service (with error handling)

## 4. Known Issues and Solutions
1. Redis Connection Errors
   - Error: `getaddrinfo EAI_AGAIN local-cloudverse-db-redis`
   - Impact: Non-critical, tests pass successfully
   - Solution: Configure Redis connection in production environment

2. Memory Usage
   - Increased Node.js heap size to 8GB
   - Recommendation: Monitor memory usage in production

## 5. Deployment Checklist
- [ ] Verify database schema changes
- [ ] Update Prisma client
- [ ] Configure Redis connection
- [ ] Set appropriate memory limits
- [ ] Update AWS SDK (v2 to v3 migration planned)

## 6. API Endpoints

### 6.1 Get Reservation List
```graphql
query getReservationList($orgId: Int!, $input: ReservationListInput!) {
  getReservationList(orgId: $orgId, input: $input) {
    nodes {
      id
      subscriptionId
      accountName
      service
      instanceType
      hoursPurchased
      hoursUsed
      percentage
      netSavings
      status
    }
    pageInfo {
      hasNextPage
      totalCount
    }
  }
}
```

### 6.2 Get Utilization Summary
```graphql
query getUtilizationSummary($orgId: Int!, $input: ReservationUtilizationInput!) {
  getUtilizationOvertimeSummary(orgId: $orgId, input: $input) {
    date
    value
  }
}
```

### 6.3 Get Reservation Summary
```graphql
query getReservationSummary($orgId: Int!, $input: RiSummaryArg!) {
  getReservationSummary(orgId: $orgId, input: $input) {
    averageCoverage
    effectiveReservationCost
    onDemandCost
    usageCost
    unUsageCost
  }
}
``` 