// ─── OCI Compute & Networking Types ────────────────────────────────────────

export interface Instance {
  id: string;
  displayName: string;
  compartmentId: string;
  availabilityDomain: string;
  shape: string;
  lifecycleState: 'RUNNING' | 'STOPPED' | 'TERMINATED' | 'PROVISIONING';
  region: string;
  timeCreated: string;
  freeformTags?: Record<string, string>;
}

export interface CreateInstanceRequest {
  displayName: string;
  compartmentId: string;
  availabilityDomain: string;
  shape: string;
  subnetId: string;
  imageId?: string;
  metadata?: Record<string, string>;
}

export interface Vcn {
  id: string;
  displayName: string;
  compartmentId: string;
  cidrBlock: string;
  dnsLabel?: string;
  lifecycleState: 'AVAILABLE' | 'PROVISIONING' | 'TERMINATED';
  timeCreated: string;
}

export interface CreateVcnRequest {
  displayName: string;
  compartmentId: string;
  cidrBlock: string;
  dnsLabel?: string;
}

export interface Subnet {
  id: string;
  displayName: string;
  compartmentId: string;
  vcnId: string;
  cidrBlock: string;
  availabilityDomain?: string;
  lifecycleState: 'AVAILABLE' | 'PROVISIONING';
  subnetDomain: 'REGIONAL' | 'AD';
}

export interface Shape {
  name: string;
  ocpus?: number;
  memoryInGBs?: number;
  isFlexible?: boolean;
}

export interface Image {
  id: string;
  displayName: string;
  operatingSystem: string;
  operatingSystemVersion: string;
  timeCreated: string;
  sizeInMBs?: number;
}

export interface AvailabilityDomain {
  name: string;
  compartmentId: string;
}

// ─── OCI Autonomous Database Types ────────────────────────────────────────

export type AdbWorkloadType =
  | 'DW'
  | 'OLTP'
  | 'AJ'
  | 'APEX';

export type AdbLicenseModel = 'LICENSE_INCLUDED' | 'BRING_YOUR_OWN_LICENSE';

export type AdbLifecycleState =
  | 'PROVISIONING'
  | 'AVAILABLE'
  | 'STOPPING'
  | 'STOPPED'
  | 'STARTING'
  | 'TERMINATING'
  | 'TERMINATED'
  | 'UPDATING'
  | 'SCALE_IN_PROGRESS'
  | 'RESTORE_IN_PROGRESS';

export interface AutonomousDatabase {
  id: string;
  displayName: string;
  compartmentId: string;
  dbName: string;
  dbVersion: string;
  workloadType: AdbWorkloadType;
  lifecycleState: AdbLifecycleState;
  isAutoScalingEnabled: boolean;
  cpuCoreCount: number;
  dataStorageSizeInTBs: number;
  licenseModel: AdbLicenseModel;
  isFreeTier: boolean;
  timeCreated: string;
  timeMaintenanceBegin?: string;
  timeMaintenanceEnd?: string;
  freeformTags?: Record<string, string>;
  connectionStrings?: Record<string, string>;
}

export interface CreateAutonomousDatabaseRequest {
  displayName: string;
  compartmentId: string;
  dbName: string;
  dbVersion?: string;
  workloadType: AdbWorkloadType;
  cpuCoreCount: number;
  dataStorageSizeInTBs: number;
  isAutoScalingEnabled?: boolean;
  licenseModel: AdbLicenseModel;
  isFreeTier?: boolean;
  adminPassword: string;
  definedTags?: Record<string, Record<string, string>>;
}

export interface AdbScalingRequest {
  autonomousDatabaseId: string;
  cpuCoreCount?: number;
  dataStorageSizeInTBs?: number;
  isAutoScalingEnabled?: boolean;
}

// ─── OCI Governance & FinOps Types ────────────────────────────────────────

export type BudgetType = 'FORECAST' | 'ACTUAL';
export type BudgetResetPeriod = 'MONTHLY' | 'QUARTERLY' | 'ANNUALLY';
export type BudgetLifecycleState = 'ACTIVE' | 'INACTIVE' | 'DELETED';

export interface Budget {
  id: string;
  displayName: string;
  compartmentId: string;
  targetCompartmentId?: string;
  targetTags?: Record<string, string>;
  amount: number;
  currency: string;
  budgetType: BudgetType;
  resetPeriod: BudgetResetPeriod;
  lifecycleState: BudgetLifecycleState;
  timeCreated: string;
  actualSpend: number;
  forecastedSpend: number;
  timeSpendComputed: string;
  alertRuleCount: number;
  description?: string;
}

export interface BudgetAlertRule {
  id: string;
  budgetId: string;
  displayName: string;
  type: 'ACTUAL' | 'FORECAST';
  threshold: number;
  thresholdType: 'PERCENTAGE' | 'ABSOLUTE';
  lifecycleState: BudgetLifecycleState;
  recipients: string;
  message?: string;
}

export interface Compartment {
  id: string;
  name: string;
  compartmentId: string;
  description?: string;
  lifecycleState: 'ACTIVE' | 'DELETED';
  timeCreated: string;
  definedTags?: Record<string, Record<string, string>>;
  freeformTags?: Record<string, string>;
}

export interface CompartmentQuota {
  compartmentId: string;
  compartmentName: string;
  resourceName: string;
  service: string;
  available: number;
  consumed: number;
  requested?: number;
}

export interface CompartmentSummary {
  compartment: Compartment;
  quota: CompartmentQuota[];
  budget?: Budget;
  usagePercent: number;
}

export interface TagDefault {
  id: string;
  compartmentId: string;
  tagDefinitionId: string;
  tagDefinitionName: string;
  tagNamespaceName: string;
  value: string;
  lifecycleState: 'ACTIVE' | 'DELETED';
}

// ─── OCI Container Engine (OKE / Kubernetes) Types ─────────────────────────

export type ClusterLifecycleState =
  | 'CREATING'
  | 'ACTIVE'
  | 'FAILED'
  | 'DELETING'
  | 'DELETED'
  | 'UPDATING';

export type NodePoolLifecycleState =
  | 'CREATING'
  | 'ACTIVE'
  | 'UPDATING'
  | 'DELETING'
  | 'DELETED'
  | 'FAILED';

export type ClusterType = 'BASIC_CLUSTER' | 'ENHANCED_CLUSTER';

export interface Cluster {
  id: string;
  name: string;
  compartmentId: string;
  kubernetesVersion: string;
  lifecycleState: ClusterLifecycleState;
  clusterType: ClusterType;
  vcnId: string;
  endpointConfig?: {
    kubernetesEndpoint?: string;
    publicEndpointEnabled?: boolean;
  };
  timeCreated: string;
  freeformTags?: Record<string, string>;
}

export interface NodePool {
  id: string;
  name: string;
  clusterId: string;
  compartmentId: string;
  kubernetesVersion: string;
  nodeShape: string;
  quantityPerSubnet: number;
  subnetIds: string[];
  lifecycleState: NodePoolLifecycleState;
  size: number;
}

export interface CreateClusterRequest {
  name: string;
  compartmentId: string;
  kubernetesVersion: string;
  vcnId: string;
  subnetIds: string[];
  clusterType: ClusterType;
  publicEndpointEnabled?: boolean;
  podCidrBlock?: string;
  serviceCidrBlock?: string;
}

export interface CreateNodePoolRequest {
  name: string;
  clusterId: string;
  compartmentId: string;
  kubernetesVersion: string;
  nodeShape: string;
  quantityPerSubnet: number;
  subnetIds: string[];
  size: number;
}

export interface WorkloadSummary {
  name: string;
  namespace: string;
  kind: 'Deployment' | 'StatefulSet' | 'DaemonSet' | 'Job';
  replicas: number;
  readyReplicas: number;
  clusterId: string;
}

export interface ClusterMetrics {
  clusterId: string;
  nodeCount: number;
  podCount: number;
  cpuUtilizationPercent: number;
  memoryUtilizationPercent: number;
}
