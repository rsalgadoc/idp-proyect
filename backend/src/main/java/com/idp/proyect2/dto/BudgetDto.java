package com.idp.proyect2.dto;

import com.oracle.bmc.budget.model.Budget;
import com.oracle.bmc.budget.model.BudgetSummary;
import java.math.BigDecimal;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;

/**
 * Lightweight DTO for a budget.
 * Maps from both the full Budget model (GET) and BudgetSummary (LIST).
 */
public record BudgetDto(
        String id,
        String compartmentId,
        String displayName,
        String description,
        String lifecycleState,
        BigDecimal amount,
        String processingPeriodType,
        String resetPeriod,
        String targetType,
        String targetCompartmentId,
        List<String> targets,
        BigDecimal actualSpend,
        BigDecimal forecastedSpend,
        String timeSpendComputed,
        String timeCreated,
        String timeUpdated,
        int alertRuleCount,
        int version,
        Map<String, String> freeformTags,
        Map<String, Map<String, Object>> definedTags
) {
    /** Builds from full Budget model (GET endpoint). */
    public static BudgetDto from(final Budget budget) {
        return new BudgetDto(
                budget.getId(),
                budget.getCompartmentId(),
                budget.getDisplayName(),
                budget.getDescription(),
                budget.getLifecycleState() != null ? budget.getLifecycleState().getValue() : null,
                budget.getAmount(),
                budget.getProcessingPeriodType() != null ? budget.getProcessingPeriodType().getValue() : null,
                budget.getResetPeriod() != null ? budget.getResetPeriod().getValue() : null,
                budget.getTargetType() != null ? budget.getTargetType().getValue() : null,
                budget.getTargetCompartmentId(),
                budget.getTargets(),
                budget.getActualSpend(),
                budget.getForecastedSpend(),
                fmtDate(budget.getTimeSpendComputed()),
                fmtDate(budget.getTimeCreated()),
                fmtDate(budget.getTimeUpdated()),
                budget.getAlertRuleCount() != null ? budget.getAlertRuleCount() : 0,
                budget.getVersion() != null ? budget.getVersion() : 0,
                budget.getFreeformTags(),
                budget.getDefinedTags()
        );
    }

    /** Builds from BudgetSummary (LIST endpoint). */
    public static BudgetDto from(final BudgetSummary summary) {
        return new BudgetDto(
                summary.getId(),
                summary.getCompartmentId(),
                summary.getDisplayName(),
                summary.getDescription(),
                summary.getLifecycleState() != null ? summary.getLifecycleState().getValue() : null,
                summary.getAmount(),
                summary.getProcessingPeriodType() != null ? summary.getProcessingPeriodType().getValue() : null,
                summary.getResetPeriod() != null ? summary.getResetPeriod().getValue() : null,
                summary.getTargetType() != null ? summary.getTargetType().getValue() : null,
                summary.getTargetCompartmentId(),
                summary.getTargets(),
                summary.getActualSpend(),
                summary.getForecastedSpend(),
                fmtDate(summary.getTimeSpendComputed()),
                fmtDate(summary.getTimeCreated()),
                fmtDate(summary.getTimeUpdated()),
                summary.getAlertRuleCount() != null ? summary.getAlertRuleCount() : 0,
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
