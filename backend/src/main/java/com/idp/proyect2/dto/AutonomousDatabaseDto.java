package com.idp.proyect2.dto;

import com.oracle.bmc.database.model.AutonomousDatabase;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;

/**
 * Lightweight DTO for an Autonomous Database.
 * Maps from both the full AutonomousDatabase model (GET endpoint)
 * and AutonomousDatabaseSummary (LIST endpoint).
 */
public record AutonomousDatabaseDto(
        String id,
        String compartmentId,
        String displayName,
        String dbName,
        String dbVersion,
        String lifecycleState,
        boolean isFreeTier,
        boolean isDedicated,
        int dataStorageSizeInTBs,
        int dataStorageSizeInGBs,
        int cpuCoreCount,
        int ocpuCount,
        String dbWorkload,
        String timeCreated,
        String timeMaintenanceBegin,
        String timeMaintenanceEnd,
        String lifecycleDetails,
        String licenseModel,
        boolean isAutoScalingEnabled,
        boolean isRefreshableClone,
        boolean isDataGuardEnabled,
        String infrastructureType,
        String privateEndpoint,
        List<String> nsgIds,
        Map<String, String> freeformTags,
        Map<String, Map<String, Object>> definedTags
) {
    /**
     * Factory method: builds from the full AutonomousDatabase model (GET).
     */
    public static AutonomousDatabaseDto from(final AutonomousDatabase adb) {
        return new AutonomousDatabaseDto(
                adb.getId(),
                adb.getCompartmentId(),
                adb.getDisplayName(),
                adb.getDbName(),
                adb.getDbVersion(),
                adb.getLifecycleState() != null ? adb.getLifecycleState().getValue() : null,
                adb.getIsFreeTier() != null && adb.getIsFreeTier(),
                adb.getIsDedicated() != null && adb.getIsDedicated(),
                adb.getDataStorageSizeInTBs() != null ? adb.getDataStorageSizeInTBs() : 0,
                adb.getDataStorageSizeInGBs() != null ? adb.getDataStorageSizeInGBs() : 0,
                adb.getCpuCoreCount() != null ? adb.getCpuCoreCount() : 0,
                adb.getOcpuCount() != null ? adb.getOcpuCount().intValue() : 0,
                adb.getDbWorkload() != null ? adb.getDbWorkload().getValue() : null,
                fmtDate(adb.getTimeCreated()),
                fmtDate(adb.getTimeMaintenanceBegin()),
                fmtDate(adb.getTimeMaintenanceEnd()),
                adb.getLifecycleDetails(),
                adb.getLicenseModel() != null ? adb.getLicenseModel().getValue() : null,
                adb.getIsAutoScalingEnabled() != null && adb.getIsAutoScalingEnabled(),
                adb.getIsRefreshableClone() != null && adb.getIsRefreshableClone(),
                adb.getIsDataGuardEnabled() != null && adb.getIsDataGuardEnabled(),
                adb.getInfrastructureType() != null ? adb.getInfrastructureType().getValue() : null,
                adb.getPrivateEndpoint(),
                adb.getNsgIds(),
                adb.getFreeformTags(),
                adb.getDefinedTags()
        );
    }

    /**
     * Factory method: builds from AutonomousDatabaseSummary (LIST).
     */
    public static AutonomousDatabaseDto from(final com.oracle.bmc.database.model.AutonomousDatabaseSummary adb) {
        return new AutonomousDatabaseDto(
                adb.getId(),
                adb.getCompartmentId(),
                adb.getDisplayName(),
                adb.getDbName(),
                adb.getDbVersion(),
                adb.getLifecycleState() != null ? adb.getLifecycleState().getValue() : null,
                adb.getIsFreeTier() != null && adb.getIsFreeTier(),
                adb.getIsDedicated() != null && adb.getIsDedicated(),
                adb.getDataStorageSizeInTBs() != null ? adb.getDataStorageSizeInTBs() : 0,
                adb.getDataStorageSizeInGBs() != null ? adb.getDataStorageSizeInGBs() : 0,
                adb.getCpuCoreCount() != null ? adb.getCpuCoreCount() : 0,
                adb.getOcpuCount() != null ? adb.getOcpuCount().intValue() : 0,
                adb.getDbWorkload() != null ? adb.getDbWorkload().getValue() : null,
                fmtDate(adb.getTimeCreated()),
                fmtDate(adb.getTimeMaintenanceBegin()),
                fmtDate(adb.getTimeMaintenanceEnd()),
                adb.getLifecycleDetails(),
                adb.getLicenseModel() != null ? adb.getLicenseModel().getValue() : null,
                adb.getIsAutoScalingEnabled() != null && adb.getIsAutoScalingEnabled(),
                adb.getIsRefreshableClone() != null && adb.getIsRefreshableClone(),
                adb.getIsDataGuardEnabled() != null && adb.getIsDataGuardEnabled(),
                adb.getInfrastructureType() != null ? adb.getInfrastructureType().getValue() : null,
                adb.getPrivateEndpoint(),
                adb.getNsgIds(),
                adb.getFreeformTags(),
                adb.getDefinedTags()
        );
    }

    private static String fmtDate(final java.util.Date date) {
        if (date == null) return null;
        return date.toInstant()
                .atOffset(ZoneOffset.UTC)
                .format(DateTimeFormatter.ISO_OFFSET_DATE_TIME);
    }
}
