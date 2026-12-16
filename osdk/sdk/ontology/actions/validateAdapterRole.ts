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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    isProviderNeutral: {
      displayName: 'IsProviderNeutral';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    mustExpose: {
      displayName: 'MustExpose';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mustNotOwn: {
      displayName: 'MustNotOwn';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    roleName: {
      displayName: 'RoleName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rolePrefix: {
      displayName: 'RolePrefix';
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
   * Validates that an adapter role conforms to repository-rules.edn taxonomy constraints.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProviderNeutral?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly mustExpose: ActionParam.PrimitiveType<'string'>;

    readonly mustNotOwn?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly roleName: ActionParam.PrimitiveType<'string'>;

    readonly rolePrefix: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validates that an adapter role conforms to repository-rules.edn taxonomy constraints.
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
 * Validates that an adapter role conforms to repository-rules.edn taxonomy constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isProviderNeutral]
 * @param {ActionParam.PrimitiveType<"string">} mustExpose
 * @param {ActionParam.PrimitiveType<"string">} [mustNotOwn]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} roleName
 * @param {ActionParam.PrimitiveType<"string">} rolePrefix
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateAdapterRole extends ActionDefinition<validateAdapterRole.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateAdapterRole';
    description: 'Validates that an adapter role conforms to repository-rules.edn taxonomy constraints.';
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
