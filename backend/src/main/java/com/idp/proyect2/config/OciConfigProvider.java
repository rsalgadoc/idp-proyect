package com.idp.proyect2.config;

import com.oracle.bmc.Region;
import com.oracle.bmc.auth.AuthenticationDetailsProvider;
import com.oracle.bmc.auth.ConfigFileAuthenticationDetailsProvider;
import com.oracle.bmc.budget.BudgetClient;
import com.oracle.bmc.containerengine.ContainerEngineClient;
import com.oracle.bmc.core.VirtualNetworkClient;
import com.oracle.bmc.database.DatabaseClient;
import jakarta.annotation.PreDestroy;
import jakarta.enterprise.context.ApplicationScoped;
import org.eclipse.microprofile.config.inject.ConfigProperty;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * CDI bean that holds OCI SDK client instances.
 * Initializes clients lazily (on first call) so the application starts
 * even without OCI configuration. Endpoints show 503 if not configured.
 *
 * Resources inject this class via {@code @Inject OciConfigProvider oci}
 * and call the typed getter methods.
 */
@ApplicationScoped
public class OciConfigProvider {

    private static final Logger LOG = LoggerFactory.getLogger(OciConfigProvider.class);

    @ConfigProperty(name = "oci.config.profile", defaultValue = "DEFAULT")
    String configProfile;

    @ConfigProperty(name = "oci.region", defaultValue = "us-ashburn-1")
    String configuredRegion;

    private volatile boolean initialized = false;
    private AuthenticationDetailsProvider authProvider;
    private Region region;
    private VirtualNetworkClient vcnClient;
    private DatabaseClient databaseClient;
    private ContainerEngineClient containerEngineClient;
    private BudgetClient budgetClient;

    // ---------------------------------------------------------------
    // Public getters — each resource calls these instead of @Inject client
    // ---------------------------------------------------------------

    public VirtualNetworkClient getVirtualNetworkClient() {
        ensureInitialized();
        return vcnClient;
    }

    public DatabaseClient getDatabaseClient() {
        ensureInitialized();
        return databaseClient;
    }

    public ContainerEngineClient getContainerEngineClient() {
        ensureInitialized();
        return containerEngineClient;
    }

    public BudgetClient getBudgetClient() {
        ensureInitialized();
        return budgetClient;
    }

    public Region getRegion() {
        ensureInitialized();
        return region;
    }

    // ---------------------------------------------------------------
    // Init
    // ---------------------------------------------------------------

    private synchronized void ensureInitialized() {
        if (initialized) return;

        try {
            LOG.info("Initializing OCI auth provider using profile '{}'", configProfile);
            this.authProvider = new ConfigFileAuthenticationDetailsProvider(configProfile);
            this.region = Region.fromRegionCodeOrId(configuredRegion);
            LOG.info("OCI region resolved to: {}", region.getRegionId());

            this.vcnClient = VirtualNetworkClient.builder()
                    .region(region).build(authProvider);
            this.databaseClient = DatabaseClient.builder()
                    .region(region).build(authProvider);
            this.containerEngineClient = ContainerEngineClient.builder()
                    .region(region).build(authProvider);
            this.budgetClient = BudgetClient.builder()
                    .region(region).build(authProvider);

            this.initialized = true;
            LOG.info("All OCI SDK clients initialized successfully");
        } catch (Exception e) {
            LOG.warn("OCI SDK clients could NOT be initialized: {}", e.getMessage());
            LOG.warn("OCI endpoints will return 503. Configure ~/.oci/config or set OCI_CONFIG_FILE.");
            LOG.debug("OCI init failure details:", e);
            throw new OciNotConfiguredException(
                    "OCI SDK is not configured. Create ~/.oci/config or set OCI_CONFIG_FILE.", e);
        }
    }

    @PreDestroy
    void cleanup() {
        if (!initialized) return;
        LOG.info("Closing OCI SDK clients");
        closeQuietly(vcnClient);
        closeQuietly(databaseClient);
        closeQuietly(containerEngineClient);
        closeQuietly(budgetClient);
    }

    private void closeQuietly(final AutoCloseable client) {
        if (client != null) {
            try { client.close(); } catch (Exception e) {
                LOG.warn("Error closing OCI client: {}", e.getMessage());
            }
        }
    }
}
