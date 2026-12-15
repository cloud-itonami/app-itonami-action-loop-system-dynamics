import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-action-loop-system-dynamics under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCycleDefinition = defineObject({
  apiName: "CycleDefinition",
  displayName: "Cycle Definition",
  pluralDisplayName: "Cycle Definitions",
  description: "A Kotoba loop-system-dynamics cycle entrypoint (e.g. bin/run.cljs) that the action adapter can invoke.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cyclePath: str(),
    classpathEntries: str(),
    isActive: bool(),
    lastInvokedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActionExecution = defineObject({
  apiName: "ActionExecution",
  displayName: "Action Execution",
  pluralDisplayName: "Action Executions",
  description: "A single run of the GitHub Action adapter, capturing inputs, outputs, and outcome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workflowRunId: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    exitCode: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCheckResult = defineObject({
  apiName: "CheckResult",
  displayName: "Check Result",
  pluralDisplayName: "Check Results",
  description: "A GitHub Checks API result emitted by the action adapter after cycle execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conclusion: str(),
    title: str(),
    summary: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExternalRevisionPin = defineObject({
  apiName: "ExternalRevisionPin",
  displayName: "External Revision Pin",
  pluralDisplayName: "External Revision Pins",
  description: "A pinned external revision (commit SHA or tag) of a dependency used by the action adapter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    repositoryRef: str(),
    revisionSha: str(),
    isLocked: bool(),
    pinnedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdapterRole = defineObject({
  apiName: "AdapterRole",
  displayName: "Adapter Role",
  pluralDisplayName: "Adapter Roles",
  description: "A role classification from the kotoba-lang repository-rules taxonomy (e.g. :github-action-adapter).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roleKeyword: str(),
    prefix: str(),
    mustConstraints: str(),
    mustNotConstraints: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLoopSystemDynamicsCore = defineObject({
  apiName: "LoopSystemDynamicsCore",
  displayName: "Loop System Dynamics Core",
  pluralDisplayName: "Loop System Dynamics Cores",
  description: "The provider-neutral core repository (kotoba-lang/loop-system-dynamics) that this adapter wraps.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    repositoryRef: str(),
    cycleCount: int(),
    isProviderNeutral: bool(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCycleExecutions = defineLink({
  apiName: "cycleExecutions",
  one: {
    object: objCycleDefinition,
    metadata: {
      apiName: "executions",
      displayName: "executions",
      pluralDisplayName: "executions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActionExecution,
    metadata: {
      apiName: "cycle",
      displayName: "cycle",
      pluralDisplayName: "cycle",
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
      apiName: "checkResults",
      displayName: "checkResults",
      pluralDisplayName: "checkResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCheckResult,
    metadata: {
      apiName: "execution",
      displayName: "execution",
      pluralDisplayName: "execution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdapterRoleAppliesTo = defineLink({
  apiName: "adapterRoleAppliesTo",
  one: {
    object: objAdapterRole,
    metadata: {
      apiName: "cores",
      displayName: "cores",
      pluralDisplayName: "cores",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLoopSystemDynamicsCore,
    metadata: {
      apiName: "role",
      displayName: "role",
      pluralDisplayName: "role",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoreRevisionPins = defineLink({
  apiName: "coreRevisionPins",
  one: {
    object: objLoopSystemDynamicsCore,
    metadata: {
      apiName: "revisionPins",
      displayName: "revisionPins",
      pluralDisplayName: "revisionPins",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExternalRevisionPin,
    metadata: {
      apiName: "core",
      displayName: "core",
      pluralDisplayName: "core",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCycleRequiresPins = defineLink({
  apiName: "cycleRequiresPins",
  one: {
    object: objCycleDefinition,
    metadata: {
      apiName: "requiredPins",
      displayName: "requiredPins",
      pluralDisplayName: "requiredPins",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExternalRevisionPin,
    metadata: {
      apiName: "cycle",
      displayName: "cycle",
      pluralDisplayName: "cycle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInvokeCycle = defineCreateObjectAction({
  objectType: objActionExecution,
  apiName: "invoke-cycle",
  displayName: "Invoke Cycle",
  description: "Creates a new ActionExecution record and invokes the specified CycleDefinition entrypoint.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workflowRunId: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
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
  description: "Creates a CheckResult record from the outcome of an ActionExecution and publishes it to the GitHub Checks API.",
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
  description: "Creates or updates an ExternalRevisionPin record, locking a dependency revision for reproducible CI runs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    repositoryRef: reqStr(),
    revisionSha: reqStr(),
    isLocked: reqBool(),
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
  description: "Validates that the repository conforms to the :github-action-adapter role constraints (must/must-not lists).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roleKeyword: reqStr(),
    prefix: reqStr(),
    mustConstraints: reqStr(),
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
  description: "Refreshes the LoopSystemDynamicsCore record by pulling the latest cycle definitions from the provider-neutral core repository.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    repositoryRef: reqStr(),
    cycleCount: reqInt(),
    isProviderNeutral: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
