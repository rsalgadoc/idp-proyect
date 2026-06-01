package com.idp.proyect2.container;

import com.idp.proyect2.config.OciConfigProvider;
import com.idp.proyect2.dto.ClusterDto;
import com.idp.proyect2.dto.NodePoolDto;
import com.oracle.bmc.containerengine.requests.CreateClusterRequest;
import com.oracle.bmc.containerengine.requests.CreateKubeconfigRequest;
import com.oracle.bmc.containerengine.requests.CreateNodePoolRequest;
import com.oracle.bmc.containerengine.requests.DeleteClusterRequest;
import com.oracle.bmc.containerengine.requests.DeleteNodePoolRequest;
import com.oracle.bmc.containerengine.requests.GetClusterOptionsRequest;
import com.oracle.bmc.containerengine.requests.GetClusterRequest;
import com.oracle.bmc.containerengine.requests.ListClustersRequest;
import com.oracle.bmc.containerengine.requests.ListNodePoolsRequest;
import com.oracle.bmc.containerengine.requests.UpdateClusterRequest;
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
import java.util.Base64;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * REST controller for OKE (Container Engine for Kubernetes).
 * Endpoints under /api/oci/container
 */
@Path("/oci/container")
@ApplicationScoped
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
@Blocking
public class OciContainerResource {

    private static final Logger LOG = LoggerFactory.getLogger(OciContainerResource.class);

    @Inject
    OciConfigProvider oci;

    // ============================================================
    // Clusters
    // ============================================================

    @GET
    @Path("/clusters")
    public Response listClusters(@QueryParam("compartmentId") final String compartmentId) {
        LOG.info("Listing OKE clusters in compartment: {}", compartmentId);
        var client = oci.getContainerEngineClient();

        var response = client.listClusters(ListClustersRequest.builder()
                .compartmentId(compartmentId).build());

        List<ClusterDto> dtos = response.getItems().stream()
                .map(s -> ClusterDto.from(s)
                        .withNodePoolCount(countNodePools(compartmentId, s.getId())))
                .collect(Collectors.toList());
        return Response.ok(dtos).build();
    }

    @GET
    @Path("/clusters/{clusterId}")
    public Response getCluster(@PathParam("clusterId") final String clusterId) {
        LOG.info("Getting OKE cluster: {}", clusterId);
        var client = oci.getContainerEngineClient();

        var response = client.getCluster(
                GetClusterRequest.builder().clusterId(clusterId).build());
        return Response.ok(ClusterDto.from(response.getCluster())).build();
    }

    @POST
    @Path("/clusters")
    public Response createCluster(
            final com.oracle.bmc.containerengine.model.CreateClusterDetails details) {
        LOG.info("Creating OKE cluster '{}'", details.getName());
        var client = oci.getContainerEngineClient();

        var response = client.createCluster(
                CreateClusterRequest.builder().createClusterDetails(details).build());
        return Response.status(Response.Status.ACCEPTED)
                .entity(Map.of(
                        "opcWorkRequestId", response.getOpcWorkRequestId(),
                        "message", "Cluster creation initiated",
                        "name", details.getName()))
                .build();
    }

    @PUT
    @Path("/clusters/{clusterId}")
    public Response updateCluster(
            @PathParam("clusterId") final String clusterId,
            final com.oracle.bmc.containerengine.model.UpdateClusterDetails details) {
        LOG.info("Updating OKE cluster: {}", clusterId);
        oci.getContainerEngineClient().updateCluster(
                UpdateClusterRequest.builder().clusterId(clusterId)
                        .updateClusterDetails(details).build());
        return Response.accepted()
                .entity(Map.of("message", "Cluster update initiated", "clusterId", clusterId))
                .build();
    }

    @DELETE
    @Path("/clusters/{clusterId}")
    public Response deleteCluster(@PathParam("clusterId") final String clusterId) {
        LOG.info("Deleting OKE cluster: {}", clusterId);
        oci.getContainerEngineClient().deleteCluster(
                DeleteClusterRequest.builder().clusterId(clusterId).build());
        return Response.noContent().build();
    }

    @GET
    @Path("/clusters/{clusterId}/kubeconfig")
    @Produces(MediaType.APPLICATION_JSON)
    public Response getKubeconfig(@PathParam("clusterId") final String clusterId) {
        LOG.info("Getting kubeconfig for cluster: {}", clusterId);
        var client = oci.getContainerEngineClient();

        var response = client.createKubeconfig(
                CreateKubeconfigRequest.builder().clusterId(clusterId).build());
        try {
            byte[] kubeconfigBytes = response.getInputStream().readAllBytes();
            String base64 = Base64.getEncoder().encodeToString(kubeconfigBytes);
            return Response.ok(Map.of(
                    "clusterId", clusterId,
                    "kubeconfigBase64", base64)).build();
        } catch (java.io.IOException e) {
            LOG.error("Failed to read kubeconfig stream", e);
            return Response.status(500)
                    .entity(Map.of("error", "Failed to read kubeconfig data")).build();
        }
    }

    // ============================================================
    // Node Pools
    // ============================================================

    @GET
    @Path("/clusters/{clusterId}/node-pools")
    public Response listNodePools(
            @PathParam("clusterId") final String clusterId,
            @QueryParam("compartmentId") final String compartmentId) {
        var client = oci.getContainerEngineClient();
        var response = client.listNodePools(ListNodePoolsRequest.builder()
                .compartmentId(compartmentId).clusterId(clusterId).build());
        List<NodePoolDto> dtos = response.getItems().stream()
                .map(NodePoolDto::from).collect(Collectors.toList());
        return Response.ok(dtos).build();
    }

    @POST
    @Path("/clusters/{clusterId}/node-pools")
    public Response createNodePool(
            @PathParam("clusterId") final String clusterId,
            final com.oracle.bmc.containerengine.model.CreateNodePoolDetails details) {
        var client = oci.getContainerEngineClient();
        var response = client.createNodePool(
                CreateNodePoolRequest.builder().createNodePoolDetails(details).build());
        return Response.status(Response.Status.ACCEPTED)
                .entity(Map.of(
                        "opcWorkRequestId", response.getOpcWorkRequestId(),
                        "message", "Node pool creation initiated"))
                .build();
    }

    @DELETE
    @Path("/node-pools/{nodePoolId}")
    public Response deleteNodePool(@PathParam("nodePoolId") final String nodePoolId) {
        oci.getContainerEngineClient().deleteNodePool(
                DeleteNodePoolRequest.builder().nodePoolId(nodePoolId).build());
        return Response.noContent().build();
    }

    @GET
    @Path("/clusters/options/{clusterOptionId}")
    public Response getClusterOptions(
            @PathParam("clusterOptionId") final String clusterOptionId,
            @QueryParam("compartmentId") final String compartmentId) {
        var client = oci.getContainerEngineClient();
        var builder = GetClusterOptionsRequest.builder().clusterOptionId(clusterOptionId);
        if (compartmentId != null && !compartmentId.isBlank())
            builder.compartmentId(compartmentId);
        var response = client.getClusterOptions(builder.build());
        return Response.ok(response.getClusterOptions()).build();
    }

    // ============================================================
    // Helpers
    // ============================================================

    private int countNodePools(final String compartmentId, final String clusterId) {
        try {
            var response = oci.getContainerEngineClient().listNodePools(
                    ListNodePoolsRequest.builder()
                            .compartmentId(compartmentId).clusterId(clusterId).limit(1000).build());
            return response.getItems().size();
        } catch (Exception e) {
            LOG.warn("Failed to count node pools for cluster {}: {}", clusterId, e.getMessage());
            return 0;
        }
    }
}
