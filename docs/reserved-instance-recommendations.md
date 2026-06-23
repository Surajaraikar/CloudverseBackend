# Reserved Instance (RI) Recommendations - Complete Feature Documentation

## Overview
Reserved Instance recommendations help organizations identify EC2 instances that can benefit from purchasing Reserved Instances to achieve cost savings over On-Demand pricing.

## Architecture & Workflow

### 1. Core Components

#### A. Service Layer
- **File**: `reserved-instance.service.ts`
- **Purpose**: Main orchestrator for RI recommendation generation
- **Key Methods**:
  - `getRules()`: Filters and returns applicable threshold rules (CPU + Network)
  - `getPotentialSaving()`: Calculates cost savings from On-Demand to RI pricing
  - `getTitle()`: Generates recommendation title with cost information

#### B. Rule-Based Validation
- **Base Class**: `BasedRuleBase` - Provides common validation framework
- **Specific Rules**:
  - `RIComputeCpuRule`: Validates CPU utilization patterns
  - `RIComputeNetworkRule`: Validates network traffic patterns (NEW)

#### C. Threshold System
- **Categories**: `PURCHASE_PLANNING_RI`
- **Resources**: 
  - `RI_COMPUTE_CPU_UTILIZATION`: CPU usage thresholds
  - `RI_COMPUTE_NETWORK`: Network traffic thresholds (NEW)
  - `RI_AGE`: Lookback period configuration

### 2. Recommendation Generation Flow

```
1. Resource Discovery
   ├── Fetch EC2 instances from ResourceData
   └── Filter by active/running status

2. Rule Application
   ├── Load threshold settings for organization
   ├── Apply CPU utilization rules
   ├── Apply Network traffic rules (NEW)
   └── Validate against observation history

3. Cost Analysis
   ├── Fetch current On-Demand pricing
   ├── Find matching Reserved Instance pricing
   ├── Calculate 3-year cost comparison
   └── Determine potential savings

4. Recommendation Output
   ├── Generate recommendation title
   ├── Set action type: PURCHASE_PLANNING_RI
   ├── Include cost savings estimate
   └── Store in recommendations table
```

### 3. New Network-Based RI Logic (Recent Changes)

#### Background
Previously, RI recommendations only considered CPU utilization. High CPU usage indicated consistent workload suitable for RI purchase.

#### Enhancement
Added network traffic analysis to better identify RI candidates:

**Rationale**: 
- Some workloads have low CPU but high network activity
- Network-heavy applications (data transfer, streaming, APIs) benefit from RI cost savings
- Dual validation (CPU + Network) improves recommendation accuracy

#### Implementation Details

**RIComputeNetworkRule Class**:
```typescript
// Validation Logic:
1. Fetch network observations for lookback period (default 30 days)
2. Calculate average network traffic
3. Compare against threshold (configured in settings)
4. Return true if average >= threshold (high network usage)

// Unit Conversion:
- Supports B, KB, MB, GB conversions
- Uses UnitConvertUtils for accurate calculations
- Handles mismatched units between observations and thresholds
```

**Service Integration**:
```typescript
// Updated getRules() method filters for:
- RI_COMPUTE_CPU_UTILIZATION (existing)
- RI_COMPUTE_NETWORK (new)
- Excludes RI_AGE (configuration only)
```

### 4. Data Flow

#### Input Data Sources:
1. **ResourceData**: EC2 instance metadata (instanceType, region, OS)
2. **ThresholdObservation**: Historical CPU/Network metrics
3. **InstanceTypeMapping**: On-Demand pricing data
4. **ReservedInstanceTypeMapping**: RI pricing data
5. **ThresholdSettingTenant**: Organization-specific thresholds

#### Processing Steps:
1. **Rule Validation**: Both CPU and Network rules must pass
2. **Cost Calculation**: Compare 3-year On-Demand vs RI costs
3. **Savings Threshold**: Only recommend if savings > configured minimum
4. **Age Validation**: Ensure sufficient observation history exists

#### Output:
- **Recommendation Record**: Stored in database
- **Title**: "Purchase Reserved Instance for {{cloudId}} to save {{cost}}"
- **Action**: PURCHASE_PLANNING_RI
- **Subtype**: PURCHASE_PLANNING_RI

### 5. Configuration

#### Threshold Settings (per Organization):
```json
{
  "PURCHASE_PLANNING_RI": [
    {
      "type": "RI_COMPUTE_CPU_UTILIZATION",
      "value": 70,      // CPU threshold percentage
      "unit": "percent",
      "rangeMin": 0,
      "rangeMax": 100
    },
    {
      "type": "RI_COMPUTE_NETWORK",
      "value": 1000,    // Network threshold
      "unit": "MB",     // Units: B, KB, MB, GB
      "rangeMin": 0,
      "rangeMax": 999999
    },
    {
      "type": "RI_AGE",
      "value": 30       // Lookback period in days
    }
  ]
}
```

### 6. Error Handling & Monitoring

#### Try-Catch Implementation:
- **Rule Validation**: Graceful degradation on metric fetch failures
- **Service Layer**: Safe filtering with empty array fallback
- **Unit Conversion**: Falls back to original value on conversion errors

#### Logging:
- Observation counts and validation results
- Cost calculation details (On-Demand vs RI pricing)
- Rule application success/failure rates

### 7. Testing Considerations

#### Test Scenarios:
1. **High CPU + High Network**: Should recommend RI
2. **High CPU + Low Network**: Should recommend RI  
3. **Low CPU + High Network**: Should recommend RI
4. **Low CPU + Low Network**: Should NOT recommend RI
5. **Insufficient Data**: Should NOT recommend RI

#### Mock Data Requirements:
- ResourceData with various instance types
- ThresholdObservation records spanning 30+ days
- Pricing data for On-Demand and RI instances
- Organization threshold configurations

### 8. Performance Considerations

#### Optimizations:
- Batch processing of instances by organization
- Efficient querying with date range filters
- Cached pricing data lookups
- Minimal observation fetching (50% threshold check)

#### Scalability:
- Designed for multi-tenant operation
- Organization-isolated threshold settings
- Paginated result processing capability

### 9. Future Enhancements

#### Potential Improvements:
1. **Multi-Cloud Support**: Extend beyond AWS to Azure/GCP
2. **Advanced Metrics**: Include disk I/O, memory utilization
3. **ML-Based Predictions**: Use historical patterns for better accuracy
4. **Cost Optimization**: Consider partial RI coverage strategies
5. **Integration**: Connect with purchasing workflows

## Migration Notes

### From Memory to Network Metrics:
- **Removed**: RI_COMPUTE_MEMORY_UTILIZATION rule
- **Added**: RI_COMPUTE_NETWORK rule with proper unit conversion
- **Maintained**: Backward compatibility with existing CPU rules
- **Database**: No schema changes required (uses existing observation tables)

This comprehensive approach ensures accurate RI recommendations based on both computational and network usage patterns, leading to better cost optimization outcomes. 