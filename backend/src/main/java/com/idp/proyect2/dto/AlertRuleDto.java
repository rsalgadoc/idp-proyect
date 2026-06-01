package com.idp.proyect2.dto;

import com.oracle.bmc.budget.model.AlertRule;
import com.oracle.bmc.budget.model.AlertRuleSummary;
import java.math.BigDecimal;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.Map;

/**
 * Lightweight DTO for a budget alert rule.
 * Maps from both the full AlertRule model (GET) and AlertRuleSummary (LIST).
 */
public record AlertRuleDto(
        String id,
        String budgetId,
        String displayName,
        String description,
        String lifecycleState,
        String type,
        BigDecimal threshold,
        String thresholdType,
        String recipients,
        String message,
        String timeCreated,
        String timeUpdated,
        int version,
        Map<String, String> freeformTags,
        Map<String, Map<String, Object>> definedTags
) {
    /** Builds from full AlertRule model (GET endpoint). */
    public static AlertRuleDto from(final AlertRule rule) {
        return new AlertRuleDto(
                rule.getId(),
                rule.getBudgetId(),
                rule.getDisplayName(),
                rule.getDescription(),
                rule.getLifecycleState() != null ? rule.getLifecycleState().getValue() : null,
                rule.getType() != null ? rule.getType().getValue() : null,
                rule.getThreshold(),
                rule.getThresholdType() != null ? rule.getThresholdType().getValue() : null,
                rule.getRecipients(),
                rule.getMessage(),
                fmtDate(rule.getTimeCreated()),
                fmtDate(rule.getTimeUpdated()),
                rule.getVersion() != null ? rule.getVersion() : 0,
                rule.getFreeformTags(),
                rule.getDefinedTags()
        );
    }

    /** Builds from AlertRuleSummary (LIST endpoint). */
    public static AlertRuleDto from(final AlertRuleSummary summary) {
        return new AlertRuleDto(
                summary.getId(),
                summary.getBudgetId(),
                summary.getDisplayName(),
                summary.getDescription(),
                summary.getLifecycleState() != null ? summary.getLifecycleState().getValue() : null,
                summary.getType() != null ? summary.getType().getValue() : null,
                summary.getThreshold(),
                summary.getThresholdType() != null ? summary.getThresholdType().getValue() : null,
                summary.getRecipients(),
                summary.getMessage(),
                fmtDate(summary.getTimeCreated()),
                fmtDate(summary.getTimeUpdated()),
                summary.getVersion() != null ? summary.getVersion() : 0,
                summary.getFreeformTags(),
                summary.getDefinedTags()
        );
    }

    private static String fmtDate(final java.util.Date date) {
        if (date == null) return null;
        return date.toInstant()
                .atOffset(ZoneOffset.UTC)
                .format(DateTimeFormatter.ISO_OFFSET_DATE_TIME);
    }
}
