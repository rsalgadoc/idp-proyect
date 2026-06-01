package com.idp.proyect2.dto;

import com.oracle.bmc.core.model.EgressSecurityRule;
import com.oracle.bmc.core.model.IngressSecurityRule;
import com.oracle.bmc.core.model.SecurityList;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;

/**
 * Lightweight DTO for a VCN Security List.
 */
public record SecurityListDto(
        String id,
        String compartmentId,
        String displayName,
        String vcnId,
        String lifecycleState,
        String timeCreated,
        List<IngressSecurityRule> ingressSecurityRules,
        List<EgressSecurityRule> egressSecurityRules,
        Map<String, String> freeformTags,
        Map<String, Map<String, Object>> definedTags
) {
    /**
     * Factory method: builds a SecurityListDto from an OCI SDK SecurityList model.
     */
    public static SecurityListDto from(final SecurityList secList) {
        var created = secList.getTimeCreated() != null
                ? secList.getTimeCreated().toInstant()
                        .atOffset(ZoneOffset.UTC)
                        .format(DateTimeFormatter.ISO_OFFSET_DATE_TIME)
                : null;

        return new SecurityListDto(
                secList.getId(),
                secList.getCompartmentId(),
                secList.getDisplayName(),
                secList.getVcnId(),
                secList.getLifecycleState() != null ? secList.getLifecycleState().getValue() : null,
                created,
                secList.getIngressSecurityRules(),
                secList.getEgressSecurityRules(),
                secList.getFreeformTags(),
                secList.getDefinedTags()
        );
    }
}
