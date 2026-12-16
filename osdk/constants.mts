export const REPO_FULL_NAME = "cloud-itonami/app-itonami-action-loop-system-dynamics" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-action-loop-system-dyn-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.actionloopsystemdynamics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiActionLoopSystemDynamics" as const;
export const ONTOLOGY_DISPLAY_NAME = "Action Loop System Dynamics" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the GitHub Action adapter that orchestrates Kotoba loop-system-dynamics cycles, adapter roles, check results, and external revision pins." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "actionLoopSystemDynamicsToRepositoryAnchor",
    "fromObject": "CycleDefinition",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "actionLoopSystemDynamicsToCanonicalParent",
    "fromObject": "CycleDefinition",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/action-loop-system-dynamics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CycleDefinition": "entityId",
  "AdapterRole": "entityId",
  "CheckResult": "entityId",
  "ExternalRevisionPin": "entityId",
  "ActionExecution": "entityId",
  "LoopSystemDynamicsCore": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "invoke-cycle": {
    "objectType": "CycleDefinition",
    "primaryKey": "entityId"
  },
  "emit-check-result": {
    "objectType": "CheckResult",
    "primaryKey": "entityId"
  },
  "pin-external-revision": {
    "objectType": "ExternalRevisionPin",
    "primaryKey": "entityId"
  },
  "sync-loop-system-dynamics-core": {
    "objectType": "LoopSystemDynamicsCore",
    "primaryKey": "entityId"
  },
  "validate-adapter-role": {
    "objectType": "AdapterRole",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
