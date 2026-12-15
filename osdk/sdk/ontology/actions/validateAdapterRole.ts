import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateAdapterRole {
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
    mustConstraints: {
      displayName: 'MustConstraints';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mustNotConstraints: {
      displayName: 'MustNotConstraints';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    prefix: {
      displayName: 'Prefix';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roleKeyword: {
      displayName: 'RoleKeyword';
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
   * Validates that the repository conforms to the :github-action-adapter role constraints (must/must-not lists).
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mustConstraints: ActionParam.PrimitiveType<'string'>;

    readonly mustNotConstraints?: ActionParam.PrimitiveType<'string'> | null;

    readonly prefix: ActionParam.PrimitiveType<'string'>;

    readonly roleKeyword: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validates that the repository conforms to the :github-action-adapter role constraints (must/must-not lists).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateAdapterRole.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateAdapterRole.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validates that the repository conforms to the :github-action-adapter role constraints (must/must-not lists).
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
 * @param {ActionParam.PrimitiveType<"string">} mustConstraints
 * @param {ActionParam.PrimitiveType<"string">} [mustNotConstraints]
 * @param {ActionParam.PrimitiveType<"string">} prefix
 * @param {ActionParam.PrimitiveType<"string">} roleKeyword
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateAdapterRole extends ActionDefinition<validateAdapterRole.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateAdapterRole';
    description: 'Validates that the repository conforms to the :github-action-adapter role constraints (must/must-not lists).';
    displayName: 'Validate Adapter Role';
    modifiedEntities: {
      AdapterRole: {
        created: true;
        modified: false;
      };
    };
    parameters: validateAdapterRole.ParamsDefinition;
    rid: 'ri.action.validate-adapter-role';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-adapter-role';

    signatures: validateAdapterRole.Signatures;
  };
  apiName: 'validateAdapterRole';
  type: 'action';
  unsanitizedApiName: 'validate-adapter-role';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateAdapterRole: validateAdapterRole = {
  apiName: 'validateAdapterRole',
  type: 'action',
  unsanitizedApiName: 'validate-adapter-role',
  osdkMetadata: $osdkMetadata,
};
