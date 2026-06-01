package com.idp.proyect2.dto;

import com.oracle.bmc.core.model.Vcn;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.Map;

/**
 * Lightweight DTO for a Virtual Cloud Network (VCN).
 */
public record VcnDto(
        String id,
        String compartmentId,
        String displayName,
        String cidrBlock,
        String dnsLabel,
        String lifecycleState,
        String timeCreated,
        String defaultRouteTableId,
        String defaultSecurityListId,
        Map<String, String> freeformTags,
        Map<String, Map<String, Object>> definedTags
) {
    /**
     * Factory method: builds a VcnDto from an OCI SDK Vcn model.
     */
    public static VcnDto from(final Vcn vcn) {
        var created = vcn.getTimeCreated() != null
                ? vcn.getTimeCreated().toInstant()
                        .atOffset(ZoneOffset.UTC)
                        .format(DateTimeFormatter.ISO_OFFSET_DATE_TIME)
                : null;

        return new VcnDto(
                vcn.getId(),
                vcn.getCompartmentId(),
                vcn.getDisplayName(),
                vcn.getCidrBlock(),
                vcn.getDnsLabel(),
                vcn.getLifecycleState() != null ? vcn.getLifecycleState().getValue() : null,
                created,
                vcn.getDefaultRouteTableId(),
                vcn.getDefaultSecurityListId(),
                vcn.getFreeformTags(),
                vcn.getDefinedTags()
        );
    }
}
