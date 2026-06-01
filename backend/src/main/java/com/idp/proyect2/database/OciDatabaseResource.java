package com.idp.proyect2.database;

import com.idp.proyect2.config.OciConfigProvider;
import com.idp.proyect2.dto.AutonomousDatabaseDto;
import com.oracle.bmc.database.model.AutonomousDatabaseSummary;
import com.oracle.bmc.database.requests.CreateAutonomousDatabaseRequest;
import com.oracle.bmc.database.requests.DeleteAutonomousDatabaseRequest;
import com.oracle.bmc.database.requests.GetAutonomousDatabaseRequest;
import com.oracle.bmc.database.requests.ListAutonomousDatabasesRequest;
import com.oracle.bmc.database.requests.StartAutonomousDatabaseRequest;
import com.oracle.bmc.database.requests.StopAutonomousDatabaseRequest;
import com.oracle.bmc.database.requests.UpdateAutonomousDatabaseRequest;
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
 * REST controller for Autonomous Database operations.
 * Endpoints under /api/oci/database
 */
@Path("/oci/database")
@ApplicationScoped
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
@Blocking
public class OciDatabaseResource {

    private static final Logger LOG = LoggerFactory.getLogger(OciDatabaseResource.class);

    @Inject
    OciConfigProvider oci;

    // ============================================================
    // Autonomous Database
    // ============================================================

    @GET
    @Path("/autonomous")
    public Response listAutonomousDatabases(
            @QueryParam("compartmentId") final String compartmentId,
            @QueryParam("dbWorkload") final String dbWorkload,
            @QueryParam("isFreeTier") final Boolean isFreeTier,
            @QueryParam("lifecycleState") final String lifecycleState) {
        LOG.info("Listing ADBs in compartment: {}", compartmentId);
        var client = oci.getDatabaseClient();

        var builder = ListAutonomousDatabasesRequest.builder()
                .compartmentId(compartmentId);

        if (dbWorkload != null && !dbWorkload.isBlank())
            builder.dbWorkload(AutonomousDatabaseSummary.DbWorkload.valueOf(dbWorkload));
        if (isFreeTier != null)
            builder.isFreeTier(isFreeTier);
        if (lifecycleState != null && !lifecycleState.isBlank())
            builder.lifecycleState(AutonomousDatabaseSummary.LifecycleState.valueOf(lifecycleState));

        var response = client.listAutonomousDatabases(builder.build());
        List<AutonomousDatabaseDto> dtos = response.getItems().stream()
                .map(AutonomousDatabaseDto::from).collect(Collectors.toList());
        return Response.ok(dtos).build();
    }

    @GET
    @Path("/autonomous/{adbId}")
    public Response getAutonomousDatabase(@PathParam("adbId") final String adbId) {
        LOG.info("Getting ADB: {}", adbId);
        var client = oci.getDatabaseClient();

        var response = client.getAutonomousDatabase(
                GetAutonomousDatabaseRequest.builder().autonomousDatabaseId(adbId).build());
        return Response.ok(AutonomousDatabaseDto.from(response.getAutonomousDatabase())).build();
    }

    @POST
    @Path("/autonomous")
    public Response createAutonomousDatabase(
            final com.oracle.bmc.database.model.CreateAutonomousDatabaseDetails details) {
        LOG.info("Creating ADB '{}'", details.getDbName());
        var client = oci.getDatabaseClient();

        var response = client.createAutonomousDatabase(
                CreateAutonomousDatabaseRequest.builder()
                        .createAutonomousDatabaseDetails(details).build());
        return Response.status(Response.Status.CREATED)
                .entity(AutonomousDatabaseDto.from(response.getAutonomousDatabase())).build();
    }

    @PUT
    @Path("/autonomous/{adbId}")
    public Response updateAutonomousDatabase(
            @PathParam("adbId") final String adbId,
            final com.oracle.bmc.database.model.UpdateAutonomousDatabaseDetails details) {
        LOG.info("Updating ADB: {}", adbId);
        var client = oci.getDatabaseClient();

        var response = client.updateAutonomousDatabase(
                UpdateAutonomousDatabaseRequest.builder()
                        .autonomousDatabaseId(adbId)
                        .updateAutonomousDatabaseDetails(details).build());
        return Response.ok(AutonomousDatabaseDto.from(response.getAutonomousDatabase())).build();
    }

    @POST
    @Path("/autonomous/{adbId}/start")
    public Response startAutonomousDatabase(@PathParam("adbId") final String adbId) {
        LOG.info("Starting ADB: {}", adbId);
        var client = oci.getDatabaseClient();

        var response = client.startAutonomousDatabase(
                StartAutonomousDatabaseRequest.builder().autonomousDatabaseId(adbId).build());
        return Response.ok(AutonomousDatabaseDto.from(response.getAutonomousDatabase())).build();
    }

    @POST
    @Path("/autonomous/{adbId}/stop")
    public Response stopAutonomousDatabase(@PathParam("adbId") final String adbId) {
        LOG.info("Stopping ADB: {}", adbId);
        var client = oci.getDatabaseClient();

        var response = client.stopAutonomousDatabase(
                StopAutonomousDatabaseRequest.builder().autonomousDatabaseId(adbId).build());
        return Response.ok(AutonomousDatabaseDto.from(response.getAutonomousDatabase())).build();
    }

    @DELETE
    @Path("/autonomous/{adbId}")
    public Response deleteAutonomousDatabase(@PathParam("adbId") final String adbId) {
        LOG.info("Deleting ADB: {}", adbId);
        oci.getDatabaseClient().deleteAutonomousDatabase(
                DeleteAutonomousDatabaseRequest.builder().autonomousDatabaseId(adbId).build());
        return Response.noContent().build();
    }
}
