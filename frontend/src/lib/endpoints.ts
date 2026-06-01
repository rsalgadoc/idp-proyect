// ─── Backend Endpoint Mapping ──────────────────────────────────────────────
// Maps frontend resource types to Quarkus REST endpoints.
// The backend wraps OCI Java SDK calls behind these routes.

export const ENDPOINTS = {
  // ── Core Infrastructure ──────────────────────────────────────────────────
  compute: {
    listInstances: (compartmentId: string) =>
      `/api/compute/instances?compartmentId=${compartmentId}`,
    getInstance: (id: string) => `/api/compute/instances/${id}`,
    createInstance: '/api/compute/instances',
    terminateInstance: (id: string) => `/api/compute/instances/${id}`,
    listShapes: (compartmentId: string) =>
      `/api/compute/shapes?compartmentId=${compartmentId}`,
    listImages: (compartmentId: string) =>
      `/api/compute/images?compartmentId=${compartmentId}`,
    listAvailabilityDomains: (compartmentId: string) =>
      `/api/identity/availabilityDomains?compartmentId=${compartmentId}`,
  },

  network: {
    listVcns: (compartmentId: string) =>
      `/api/network/vcns?compartmentId=${compartmentId}`,
    getVcn: (id: string) => `/api/network/vcns/${id}`,
    createVcn: '/api/network/vcns',
    deleteVcn: (id: string) => `/api/network/vcns/${id}`,
    listSubnets: (compartmentId: string, vcnId?: string) =>
      `/api/network/subnets?compartmentId=${compartmentId}${vcnId ? `&vcnId=${vcnId}` : ''}`,
  },

  // ── Database ─────────────────────────────────────────────────────────────
  database: {
    listAutonomousDatabases: (compartmentId: string) =>
      `/api/database/autonomous?compartmentId=${compartmentId}`,
    getAutonomousDatabase: (id: string) => `/api/database/autonomous/${id}`,
    createAutonomousDatabase: '/api/database/autonomous',
    updateAutonomousDatabase: (id: string) => `/api/database/autonomous/${id}`,
    deleteAutonomousDatabase: (id: string) => `/api/database/autonomous/${id}`,
    startDatabase: (id: string) => `/api/database/autonomous/${id}/start`,
    stopDatabase: (id: string) => `/api/database/autonomous/${id}/stop`,
    scaleDatabase: (id: string) => `/api/database/autonomous/${id}/scale`,
  },

  // ── Developer Services (OKE) ─────────────────────────────────────────────
  oke: {
    listClusters: (compartmentId: string) =>
      `/api/oke/clusters?compartmentId=${compartmentId}`,
    getCluster: (id: string) => `/api/oke/clusters/${id}`,
    createCluster: '/api/oke/clusters',
    deleteCluster: (id: string) => `/api/oke/clusters/${id}`,
    listNodePools: (clusterId: string) =>
      `/api/oke/clusters/${clusterId}/nodePools`,
    createNodePool: (clusterId: string) =>
      `/api/oke/clusters/${clusterId}/nodePools`,
    getClusterMetrics: (clusterId: string) =>
      `/api/oke/clusters/${clusterId}/metrics`,
    listWorkloads: (clusterId: string) =>
      `/api/oke/clusters/${clusterId}/workloads`,
  },

  // ── Governance & FinOps ──────────────────────────────────────────────────
  governance: {
    listBudgets: (compartmentId: string) =>
      `/api/governance/budgets?compartmentId=${compartmentId}`,
    getBudget: (id: string) => `/api/governance/budgets/${id}`,
    createBudget: '/api/governance/budgets',
    listCompartments: (compartmentId: string) =>
      `/api/governance/compartments?compartmentId=${compartmentId}`,
    getCompartmentQuota: (compartmentId: string) =>
      `/api/governance/compartments/${compartmentId}/quota`,
    listLimits: (compartmentId: string) =>
      `/api/governance/limits?compartmentId=${compartmentId}`,
  },
} as const;
