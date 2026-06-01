package com.idp.proyect2.governance;

import com.idp.proyect2.config.OciConfigProvider;
import com.idp.proyect2.dto.AlertRuleDto;
import com.idp.proyect2.dto.BudgetDto;
import com.oracle.bmc.budget.model.LifecycleState;
import com.oracle.bmc.budget.requests.CreateBudgetRequest;
import com.oracle.bmc.budget.requests.DeleteBudgetRequest;
import com.oracle.bmc.budget.requests.GetBudgetRequest;
import com.oracle.bmc.budget.requests.ListAlertRulesRequest;
import com.oracle.bmc.budget.requests.ListBudgetsRequest;
import com.oracle.bmc.budget.requests.UpdateBudgetRequest;
import io.smallrye.common.annotation.Blocking;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.DELETE;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.PUT;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.QueryParam;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.util.List;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * REST controller for OCI Budget & Governance.
 * Endpoints under /api/oci/governance
 */
@Path("/oci/governance")
@ApplicationScoped
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
@Blocking
public class OciGovernanceResource {

    private static final Logger LOG = LoggerFactory.getLogger(OciGovernanceResource.class);

    @Inject
    OciConfigProvider oci;

    // ============================================================
    // Budgets
    // ============================================================

    @GET
    @Path("/budgets")
    public Response listBudgets(
            @QueryParam("compartmentId") final String compartmentId,
            @QueryParam("targetType") final String targetType,
            @QueryParam("lifecycleState") final String lifecycleState,
            @QueryParam("limit") final Integer limit) {
        LOG.info("Listing budgets in compartment: {}", compartmentId);
        var client = oci.getBudgetClient();

        var builder = ListBudgetsRequest.builder().compartmentId(compartmentId);
        if (targetType != null && !targetType.isBlank())
            builder.targetType(ListBudgetsRequest.TargetType.create(targetType));
        if (lifecycleState != null && !lifecycleState.isBlank())
            builder.lifecycleState(LifecycleState.valueOf(lifecycleState));
        if (limit != null && limit > 0 && limit <= 1000)
            builder.limit(limit);

        var response = client.listBudgets(builder.build());
        List<BudgetDto> dtos = response.getItems().stream()
                .map(BudgetDto::from).collect(Collectors.toList());
        return Response.ok(dtos).build();
    }

    @GET
    @Path("/budgets/{budgetId}")
    public Response getBudget(@PathParam("budgetId") final String budgetId) {
        var client = oci.getBudgetClient();
        var response = client.getBudget(
                GetBudgetRequest.builder().budgetId(budgetId).build());
        return Response.ok(BudgetDto.from(response.getBudget())).build();
    }

    @POST
    @Path("/budgets")
    public Response createBudget(
            final com.oracle.bmc.budget.model.CreateBudgetDetails details) {
        LOG.info("Creating budget '{}'", details.getDisplayName());
        var client = oci.getBudgetClient();

        var response = client.createBudget(
                CreateBudgetRequest.builder().createBudgetDetails(details).build());
        return Response.status(Response.Status.CREATED)
                .entity(BudgetDto.from(response.getBudget())).build();
    }

    @PUT
    @Path("/budgets/{budgetId}")
    public Response updateBudget(
            @PathParam("budgetId") final String budgetId,
            final com.oracle.bmc.budget.model.UpdateBudgetDetails details) {
        var client = oci.getBudgetClient();
        var response = client.updateBudget(
                UpdateBudgetRequest.builder().budgetId(budgetId)
                        .updateBudgetDetails(details).build());
        return Response.ok(BudgetDto.from(response.getBudget())).build();
    }

    @DELETE
    @Path("/budgets/{budgetId}")
    public Response deleteBudget(@PathParam("budgetId") final String budgetId) {
        oci.getBudgetClient().deleteBudget(
                DeleteBudgetRequest.builder().budgetId(budgetId).build());
        return Response.noContent().build();
    }

    // ============================================================
    // Alert Rules
    // ============================================================

    @GET
    @Path("/budgets/{budgetId}/alerts")
    public Response listAlertRules(
            @PathParam("budgetId") final String budgetId,
            @QueryParam("lifecycleState") final String lifecycleState,
            @QueryParam("limit") final Integer limit) {
        var client = oci.getBudgetClient();

        var builder = ListAlertRulesRequest.builder().budgetId(budgetId);
        if (lifecycleState != null && !lifecycleState.isBlank())
            builder.lifecycleState(LifecycleState.valueOf(lifecycleState));
        if (limit != null && limit > 0 && limit <= 1000)
            builder.limit(limit);

        var response = client.listAlertRules(builder.build());
        List<AlertRuleDto> dtos = response.getItems().stream()
                .map(AlertRuleDto::from).collect(Collectors.toList());
        return Response.ok(dtos).build();
    }
}
