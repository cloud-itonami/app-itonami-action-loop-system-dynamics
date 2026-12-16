<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-action-loop-system-dynamics — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-action-loop-system-dyn-v1`
- **Display Name**: Action Loop System Dynamics
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `actionLoopSystemDynamicsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `actionLoopSystemDynamicsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CycleDefinition` (PK: `entityId`) — A declarative definition of a Kotoba loop-system-dynamics cycle to be executed by the GitHub Action adapter.
- `AdapterRole` (PK: `entityId`) — A role classification per kotoba-lang/loop-ux-kaizen repository-rules.edn taxonomy, governing adapter behavior.
- `CheckResult` (PK: `entityId`) — The outcome of a GitHub Action check emitted by the adapter after cycle execution.
- `ExternalRevisionPin` (PK: `entityId`) — A pinned reference to an external repository revision used during cycle execution.
- `ActionExecution` (PK: `entityId`) — A record of a single GitHub Action invocation, linking cycle definitions to their outcomes.
- `LoopSystemDynamicsCore` (PK: `entityId`) — The provider-neutral core artifact synchronized from kotoba-lang/loop-system-dynamics.
