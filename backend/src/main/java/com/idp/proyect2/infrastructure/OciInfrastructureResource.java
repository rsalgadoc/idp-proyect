package com.idp.proyect2.infrastructure;

import com.idp.proyect2.config.OciConfigProvider;
import com.idp.proyect2.dto.SecurityListDto;
import com.idp.proyect2.dto.SubnetDto;
import com.idp.proyect2.dto.VcnDto;
import com.oracle.bmc.core.requests.CreateVcnRequest;
import com.oracle.bmc.core.requests.DeleteVcnRequest;
import com.oracle.bmc.core.requests.GetSecurityListRequest;
import com.oracle.bmc.core.requests.GetSubnetRequest;
import com.oracle.bmc.core.requests.GetVcnRequest;
import com.oracle.bmc.core.requests.ListSecurityListsRequest;
import com.oracle.bmc.core.requests.ListSubnetsRequest;
import com.oracle.bmc.core.requests.ListVcnsRequest;
import io.smallrye.common.annotation.Blocking;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.DELETE;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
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
 * REST controller for OCI VCN infrastructure.
 * Endpoints under /api/oci/infrastructure
 */
@Path("/oci/infrastructure")
@ApplicationScoped
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
@Blocking
public class OciInfrastructureResource {

    private static final Logger LOG = LoggerFactory.getLogger(OciInfrastructureResource.class);

    @Inject
    OciConfigProvider oci;

    // ============================================================
    // VCN
    // ============================================================

    @GET
    @Path("/vcns")
    public Response listVcns(@QueryParam("compartmentId") final String compartmentId) {
        LOG.info("Listing VCNs in compartment: {}", compartmentId);
        var client = oci.getVirtualNetworkClient();

        var response = client.listVcns(ListVcnsRequest.builder()
                .compartmentId(compartmentId).build());
        List<VcnDto> dtos = response.getItems().stream()
                .map(VcnDto::from).collect(Collectors.toList());
        return Response.ok(dtos).build();
    }

    @GET
    @Path("/vcns/{vcnId}")
    public Response getVcn(@PathParam("vcnId") final String vcnId) {
        LOG.info("Getting VCN: {}", vcnId);
        var client = oci.getVirtualNetworkClient();

        var response = client.getVcn(GetVcnRequest.builder().vcnId(vcnId).build());
        return Response.ok(VcnDto.from(response.getVcn())).build();
    }

    @POST
    @Path("/vcns")
    public Response createVcn(final com.oracle.bmc.core.model.CreateVcnDetails details) {
        LOG.info("Creating VCN '{}'", details.getDisplayName());
        var client = oci.getVirtualNetworkClient();

        var response = client.createVcn(CreateVcnRequest.builder()
                .createVcnDetails(details).build());
        return Response.status(Response.Status.CREATED)
                .entity(VcnDto.from(response.getVcn())).build();
    }

    @DELETE
    @Path("/vcns/{vcnId}")
    public Response deleteVcn(@PathParam("vcnId") final String vcnId) {
        LOG.info("Deleting VCN: {}", vcnId);
        oci.getVirtualNetworkClient().deleteVcn(
                DeleteVcnRequest.builder().vcnId(vcnId).build());
        return Response.noContent().build();
    }

    // ============================================================
    // Subnets
    // ============================================================

    @GET
    @Path("/vcns/{vcnId}/subnets")
    public Response listSubnets(
            @PathParam("vcnId") final String vcnId,
            @QueryParam("compartmentId") final String compartmentId) {
        LOG.info("Listing subnets for VCN {}", vcnId);
        var client = oci.getVirtualNetworkClient();

        var response = client.listSubnets(ListSubnetsRequest.builder()
                .compartmentId(compartmentId).vcnId(vcnId).build());
        List<SubnetDto> dtos = response.getItems().stream()
                .map(SubnetDto::from).collect(Collectors.toList());
        return Response.ok(dtos).build();
    }

    @GET
    @Path("/subnets/{subnetId}")
    public Response getSubnet(@PathParam("subnetId") final String subnetId) {
        var client = oci.getVirtualNetworkClient();
        var response = client.getSubnet(
                GetSubnetRequest.builder().subnetId(subnetId).build());
        return Response.ok(SubnetDto.from(response.getSubnet())).build();
    }

    // ============================================================
    // Security Lists
    // ============================================================

    @GET
    @Path("/vcns/{vcnId}/security-lists")
    public Response listSecurityLists(
            @PathParam("vcnId") final String vcnId,
            @QueryParam("compartmentId") final String compartmentId) {
        var client = oci.getVirtualNetworkClient();
        var response = client.listSecurityLists(ListSecurityListsRequest.builder()
                .compartmentId(compartmentId).vcnId(vcnId).build());
        List<SecurityListDto> dtos = response.getItems().stream()
                .map(SecurityListDto::from).collect(Collectors.toList());
        return Response.ok(dtos).build();
    }

    @GET
    @Path("/security-lists/{securityListId}")
    public Response getSecurityList(@PathParam("securityListId") final String securityListId) {
        var client = oci.getVirtualNetworkClient();
        var response = client.getSecurityList(
                GetSecurityListRequest.builder().securityListId(securityListId).build());
        return Response.ok(SecurityListDto.from(response.getSecurityList())).build();
    }
}
