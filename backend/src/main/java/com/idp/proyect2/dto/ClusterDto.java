package com.idp.proyect2.dto;

import com.oracle.bmc.containerengine.model.Cluster;
import com.oracle.bmc.containerengine.model.ClusterSummary;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.Map;

/**
 * Lightweight DTO for an OKE cluster.
 * Maps from both the full Cluster model (GET) and ClusterSummary (LIST).
 */
public record ClusterDto(
        String id,
        String compartmentId,
        String name,
        String kubernetesVersion,
        String lifecycleState,
        String timeCreated,
        String timeUpdated,
        String vcnId,
        String endpointPublicIp,
        String endpointPrivateIp,
        String kubernetesEndpoint,
        String endpointSubnetId,
        int nodePoolCount,
        Map<String, String> freeformTags,
        Map<String, Map<String, Object>> definedTags
) {
    /** Builds from the full Cluster model (GET endpoint). */
    public static ClusterDto from(final Cluster cluster) {
        return new ClusterDto(
                cluster.getId(),
                cluster.getCompartmentId(),
                cluster.getName(),
                cluster.getKubernetesVersion(),
                cluster.getLifecycleState() != null ? cluster.getLifecycleState().getValue() : null,
                safeGetCreated(cluster.getMetadata()),
                safeGetUpdated(cluster.getMetadata()),
                cluster.getVcnId(),
                cluster.getEndpoints() != null ? cluster.getEndpoints().getPublicEndpoint() : null,
                cluster.getEndpoints() != null ? cluster.getEndpoints().getPrivateEndpoint() : null,
                cluster.getEndpoints() != null ? cluster.getEndpoints().getKubernetes() : null,
                cluster.getEndpointConfig() != null ? cluster.getEndpointConfig().getSubnetId() : null,
                0,
                cluster.getFreeformTags(),
                cluster.getDefinedTags()
        );
    }

    /** Builds from ClusterSummary (LIST endpoint). */
    public static ClusterDto from(final ClusterSummary summary) {
        return new ClusterDto(
                summary.getId(),
                summary.getCompartmentId(),
                summary.getName(),
                summary.getKubernetesVersion(),
                summary.getLifecycleState() != null ? summary.getLifecycleState().getValue() : null,
                safeGetCreated(summary.getMetadata()),
                safeGetUpdated(summary.getMetadata()),
                summary.getVcnId(),
                summary.getEndpoints() != null ? summary.getEndpoints().getPublicEndpoint() : null,
                summary.getEndpoints() != null ? summary.getEndpoints().getPrivateEndpoint() : null,
                summary.getEndpoints() != null ? summary.getEndpoints().getKubernetes() : null,
                summary.getEndpointConfig() != null ? summary.getEndpointConfig().getSubnetId() : null,
                0,
                summary.getFreeformTags(),
                summary.getDefinedTags()
        );
    }

    /** Returns a new ClusterDto with an updated nodePoolCount. */
    public ClusterDto withNodePoolCount(final int count) {
        return new ClusterDto(
                id, compartmentId, name, kubernetesVersion, lifecycleState,
                timeCreated, timeUpdated, vcnId,
                endpointPublicIp, endpointPrivateIp, kubernetesEndpoint,
                endpointSubnetId,
                count, freeformTags, definedTags
        );
    }

    // ---- private helpers ----

    private static String safeGetCreated(
            final com.oracle.bmc.containerengine.model.ClusterMetadata meta) {
        return meta != null && meta.getTimeCreated() != null
                ? fmtDate(meta.getTimeCreated()) : null;
    }

    private static String safeGetUpdated(
            final com.oracle.bmc.containerengine.model.ClusterMetadata meta) {
        return meta != null && meta.getTimeUpdated() != null
                ? fmtDate(meta.getTimeUpdated()) : null;
    }

    private static String fmtDate(final java.util.Date date) {
        if (date == null) return null;
        return date.toInstant()
                .atOffset(ZoneOffset.UTC)
                .format(DateTimeFormatter.ISO_OFFSET_DATE_TIME);
    }
}
