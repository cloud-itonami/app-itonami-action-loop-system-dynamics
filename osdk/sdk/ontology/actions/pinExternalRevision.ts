import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace pinExternalRevision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isLocked: {
      displayName: 'IsLocked';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    pinnedAt: {
      displayName: 'PinnedAt';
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
    revisionSha: {
      displayName: 'RevisionSha';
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
   * Creates or updates an ExternalRevisionPin record, locking a dependency revision for reproducible CI runs.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLocked: ActionParam.PrimitiveType<'boolean'>;

    readonly pinnedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryRef: ActionParam.PrimitiveType<'string'>;

    readonly revisionSha: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates an ExternalRevisionPin record, locking a dependency revision for reproducible CI runs.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: pinExternalRevision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<pinExternalRevision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates an ExternalRevisionPin record, locking a dependency revision for reproducible CI runs.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isLocked
 * @param {ActionParam.PrimitiveType<"timestamp">} [pinnedAt]
 * @param {ActionParam.PrimitiveType<"string">} repositoryRef
 * @param {ActionParam.PrimitiveType<"string">} revisionSha
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface pinExternalRevision extends ActionDefinition<pinExternalRevision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'pinExternalRevision';
    description: 'Creates or updates an ExternalRevisionPin record, locking a dependency revision for reproducible CI runs.';
    displayName: 'Pin External Revision';
    modifiedEntities: {
      ExternalRevisionPin: {
        created: true;
        modified: false;
      };
    };
    parameters: pinExternalRevision.ParamsDefinition;
    rid: 'ri.action.pin-external-revision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'pin-external-revision';

    signatures: pinExternalRevision.Signatures;
  };
  apiName: 'pinExternalRevision';
  type: 'action';
  unsanitizedApiName: 'pin-external-revision';
  osdkMetadata: typeof $osdkMetadata;
}

export const pinExternalRevision: pinExternalRevision = {
  apiName: 'pinExternalRevision',
  type: 'action',
  unsanitizedApiName: 'pin-external-revision',
  osdkMetadata: $osdkMetadata,
};
