import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncLoopSystemDynamicsCore {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cycleCount: {
      displayName: 'CycleCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isProviderNeutral: {
      displayName: 'IsProviderNeutral';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryRef: {
      displayName: 'RepositoryRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Refreshes the LoopSystemDynamicsCore record by pulling the latest cycle definitions from the provider-neutral core repository.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cycleCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProviderNeutral: ActionParam.PrimitiveType<'boolean'>;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryRef: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Refreshes the LoopSystemDynamicsCore record by pulling the latest cycle definitions from the provider-neutral core repository.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncLoopSystemDynamicsCore.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncLoopSystemDynamicsCore.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Refreshes the LoopSystemDynamicsCore record by pulling the latest cycle definitions from the provider-neutral core repository.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} cycleCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isProviderNeutral
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"string">} repositoryRef
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncLoopSystemDynamicsCore extends ActionDefinition<syncLoopSystemDynamicsCore.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncLoopSystemDynamicsCore';
    description: 'Refreshes the LoopSystemDynamicsCore record by pulling the latest cycle definitions from the provider-neutral core repository.';
    displayName: 'Sync Loop System Dynamics Core';
    modifiedEntities: {
      LoopSystemDynamicsCore: {
        created: true;
        modified: false;
      };
    };
    parameters: syncLoopSystemDynamicsCore.ParamsDefinition;
    rid: 'ri.action.sync-loop-system-dynamics-core';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-loop-system-dynamics-core';

    signatures: syncLoopSystemDynamicsCore.Signatures;
  };
  apiName: 'syncLoopSystemDynamicsCore';
  type: 'action';
  unsanitizedApiName: 'sync-loop-system-dynamics-core';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncLoopSystemDynamicsCore: syncLoopSystemDynamicsCore = {
  apiName: 'syncLoopSystemDynamicsCore',
  type: 'action',
  unsanitizedApiName: 'sync-loop-system-dynamics-core',
  osdkMetadata: $osdkMetadata,
};
