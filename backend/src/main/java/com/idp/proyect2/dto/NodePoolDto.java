package com.idp.proyect2.dto;

import com.oracle.bmc.containerengine.model.NodePool;
import com.oracle.bmc.containerengine.model.NodePoolSummary;
import java.util.List;
import java.util.Map;

/**
 * Lightweight DTO for an OKE node pool.
 * Maps from both the full NodePool model (GET) and NodePoolSummary (LIST).
 */
public record NodePoolDto(
        String id,
        String compartmentId,
        String name,
        String clusterId,
        String kubernetesVersion,
        String lifecycleState,
        String nodeImageId,
        String nodeImageName,
        String nodeShape,
        int quantityPerSubnet,
        int actualNodeCount,
        List<String> subnetIds,
        String sshPublicKey,
        Map<String, String> freeformTags,
        Map<String, Map<String, Object>> definedTags
) {
    /** Builds from the full NodePool model (GET endpoint). */
    public static NodePoolDto from(final NodePool nodePool) {
        var actualCount = nodePool.getNodes() != null ? nodePool.getNodes().size() : 0;
        var qty = nodePool.getQuantityPerSubnet() != null ? nodePool.getQuantityPerSubnet() : 0;

        return new NodePoolDto(
                nodePool.getId(),
                nodePool.getCompartmentId(),
                nodePool.getName(),
                nodePool.getClusterId(),
                nodePool.getKubernetesVersion(),
                nodePool.getLifecycleState() != null ? nodePool.getLifecycleState().getValue() : null,
                nodePool.getNodeImageId(),
                nodePool.getNodeImageName(),
                nodePool.getNodeShape(),
                qty,
                actualCount,
                nodePool.getSubnetIds(),
                nodePool.getSshPublicKey(),
                nodePool.getFreeformTags(),
                nodePool.getDefinedTags()
        );
    }

    /** Builds from NodePoolSummary (LIST endpoint). */
    public static NodePoolDto from(final NodePoolSummary summary) {
        var qty = summary.getQuantityPerSubnet() != null ? summary.getQuantityPerSubnet() : 0;

        return new NodePoolDto(
                summary.getId(),
                summary.getCompartmentId(),
                summary.getName(),
                summary.getClusterId(),
                summary.getKubernetesVersion(),
                summary.getLifecycleState() != null ? summary.getLifecycleState().getValue() : null,
                summary.getNodeImageId(),
                summary.getNodeImageName(),
                summary.getNodeShape(),
                qty,
                0, // actual node count not available in NodePoolSummary
                summary.getSubnetIds(),
                summary.getSshPublicKey(),
                summary.getFreeformTags(),
                summary.getDefinedTags()
        );
    }
}
