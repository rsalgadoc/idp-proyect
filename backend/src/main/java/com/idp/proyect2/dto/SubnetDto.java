package com.idp.proyect2.dto;

import com.oracle.bmc.core.model.Subnet;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;

/**
 * Lightweight DTO for a VCN subnet.
 */
public record SubnetDto(
        String id,
        String compartmentId,
        String displayName,
        String cidrBlock,
        String vcnId,
        String subnetDomain,
        String lifecycleState,
        String timeCreated,
        boolean prohibitPublicIpOnVnic,
        List<String> securityListIds,
        String routeTableId,
        Map<String, String> freeformTags,
        Map<String, Map<String, Object>> definedTags
) {
    /**
     * Factory method: builds a SubnetDto from an OCI SDK Subnet model.
     */
    public static SubnetDto from(final Subnet subnet) {
        var created = subnet.getTimeCreated() != null
                ? subnet.getTimeCreated().toInstant()
                        .atOffset(ZoneOffset.UTC)
                        .format(DateTimeFormatter.ISO_OFFSET_DATE_TIME)
                : null;

        return new SubnetDto(
                subnet.getId(),
                subnet.getCompartmentId(),
                subnet.getDisplayName(),
                subnet.getCidrBlock(),
                subnet.getVcnId(),
                subnet.getSubnetDomainName(),
                subnet.getLifecycleState() != null ? subnet.getLifecycleState().getValue() : null,
                created,
                subnet.getProhibitPublicIpOnVnic() != null && subnet.getProhibitPublicIpOnVnic(),
                subnet.getSecurityListIds(),
                subnet.getRouteTableId(),
                subnet.getFreeformTags(),
                subnet.getDefinedTags()
        );
    }
}
