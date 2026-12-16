import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCycleDefinition = defineObject({
  apiName: "CycleDefinition",
  displayName: "Cycle Definition",
  pluralDisplayName: "Cycle Definitions",
  description: "A declarative definition of a Kotoba loop-system-dynamics cycle to be executed by the GitHub Action adapter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cycleScriptPath: str(),
    lastExecutedAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdapterRole = defineObject({
  apiName: "AdapterRole",
  displayName: "Adapter Role",
  pluralDisplayName: "Adapter Roles",
  description: "A role classification per kotoba-lang/loop-ux-kaizen repository-rules.edn taxonomy, governing adapter behavior.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rolePrefix: str(),
    roleName: str(),
    mustExpose: str(),
    mustNotOwn: str(),
    isProviderNeutral: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCheckResult = defineObject({
  apiName: "CheckResult",
  displayName: "Check Result",
  pluralDisplayName: "Check Results",
  description: "The outcome of a GitHub Action check emitted by the adapter after cycle execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conclusion: str(),
    title: str(),
    summary: str(),
    emittedAt: ts(),
    isBlocking: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExternalRevisionPin = defineObject({
  apiName: "ExternalRevisionPin",
  displayName: "External Revision Pin",
  pluralDisplayName: "External Revision Pins",
  description: "A pinned reference to an external repository revision used during cycle execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    repositorySlug: str(),
    revisionSha: str(),
    pinnedAt: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActionExecution = defineObject({
  apiName: "ActionExecution",
  displayName: "Action Execution",
  pluralDisplayName: "Action Executions",
  description: "A record of a single GitHub Action invocation, linking cycle definitions to their outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workflowRunId: str(),
    startedAt: ts(),
    completedAt: ts(),
    durationSeconds: int(),
    exitCode: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLoopSystemDynamicsCore = defineObject({
  apiName: "LoopSystemDynamicsCore",
  displayName: "Loop System Dynamics Core",
  pluralDisplayName: "Loop System Dynamics Cores",
  description: "The provider-neutral core artifact synchronized from kotoba-lang/loop-system-dynamics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceRepository: str(),
    syncedAt: ts(),
    contractVersion: str(),
    isSynced: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCycleExecutions = defineLink({
  apiName: "cycleExecutions",
  one: {
    object: objCycleDefinition,
    metadata: {
      apiName: "cycleDefinition",
      displayName: "cycleDefinition",
      pluralDisplayName: "cycleDefinition",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActionExecution,
    metadata: {
      apiName: "executions",
      displayName: "executions",
      pluralDisplayName: "executions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExecutionCheckResults = defineLink({
  apiName: "executionCheckResults",
  one: {
    object: objActionExecution,
    metadata: {
      apiName: "actionExecution",
      displayName: "actionExecution",
      pluralDisplayName: "actionExecution",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCheckResult,
    metadata: {
      apiName: "checkResults",
      displayName: "checkResults",
      pluralDisplayName: "checkResults",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCycleRevisionPins = defineLink({
  apiName: "cycleRevisionPins",
  one: {
    object: objCycleDefinition,
    metadata: {
      apiName: "cycleDefinitionViaCycleRevisionPins",
      displayName: "cycleDefinitionViaCycleRevisionPins",
      pluralDisplayName: "cycleDefinitionViaCycleRevisionPins",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExternalRevisionPin,
    metadata: {
      apiName: "revisionPins",
      displayName: "revisionPins",
      pluralDisplayName: "revisionPins",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdapterRoleExecutions = defineLink({
  apiName: "adapterRoleExecutions",
  one: {
    object: objAdapterRole,
    metadata: {
      apiName: "adapterRole",
      displayName: "adapterRole",
      pluralDisplayName: "adapterRole",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActionExecution,
    metadata: {
      apiName: "executionsRef4",
      displayName: "executionsRef4",
      pluralDisplayName: "executionsRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoreCycleDefinitions = defineLink({
  apiName: "coreCycleDefinitions",
  one: {
    object: objLoopSystemDynamicsCore,
    metadata: {
      apiName: "coreArtifact",
      displayName: "coreArtifact",
      pluralDisplayName: "coreArtifact",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCycleDefinition,
    metadata: {
      apiName: "cycleDefinitions",
      displayName: "cycleDefinitions",
      pluralDisplayName: "cycleDefinitions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "actionLoopSystemDynamicsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "actionLoopSystemDynamicsGovernedRecords",
      displayName: "actionLoopSystemDynamicsGovernedRecords",
      pluralDisplayName: "actionLoopSystemDynamicsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCycleDefinition,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "actionLoopSystemDynamicsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "actionLoopSystemDynamicsDomainItems",
      displayName: "actionLoopSystemDynamicsDomainItems",
      pluralDisplayName: "actionLoopSystemDynamicsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCycleDefinition,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInvokeCycle = defineCreateObjectAction({
  objectType: objCycleDefinition,
  apiName: "invoke-cycle",
  displayName: "Invoke Cycle",
  description: "Triggers execution of a defined cycle script within the GitHub Action adapter.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cycleScriptPath: reqStr(),
    lastExecutedAt: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitCheckResult = defineCreateObjectAction({
  objectType: objCheckResult,
  apiName: "emit-check-result",
  displayName: "Emit Check Result",
  description: "Creates or updates a GitHub Actions check result record after cycle completion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    conclusion: reqStr(),
    title: reqStr(),
    summary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPinExternalRevision = defineCreateObjectAction({
  objectType: objExternalRevisionPin,
  apiName: "pin-external-revision",
  displayName: "Pin External Revision",
  description: "Pins a specific external repository revision for use in cycle execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    repositorySlug: reqStr(),
    revisionSha: reqStr(),
    pinnedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncLoopSystemDynamicsCore = defineCreateObjectAction({
  objectType: objLoopSystemDynamicsCore,
  apiName: "sync-loop-system-dynamics-core",
  displayName: "Sync Loop System Dynamics Core",
  description: "Synchronizes the provider-neutral core artifact from the upstream repository.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceRepository: reqStr(),
    syncedAt: reqTs(),
    contractVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateAdapterRole = defineCreateObjectAction({
  objectType: objAdapterRole,
  apiName: "validate-adapter-role",
  displayName: "Validate Adapter Role",
  description: "Validates that an adapter role conforms to repository-rules.edn taxonomy constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rolePrefix: reqStr(),
    roleName: reqStr(),
    mustExpose: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
