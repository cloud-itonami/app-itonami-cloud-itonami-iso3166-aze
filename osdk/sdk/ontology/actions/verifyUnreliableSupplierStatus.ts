import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyUnreliableSupplierStatus {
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
    isCurrentlyListed: {
      displayName: 'IsCurrentlyListed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    listingDate: {
      displayName: 'ListingDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    listingReason: {
      displayName: 'ListingReason';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registryEntryId: {
      displayName: 'RegistryEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    removalDate: {
      displayName: 'RemovalDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    supplierVvgCode: {
      displayName: 'SupplierVvgCode';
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
   * Independently recompute whether an operator matches any entry in the etibarsız təchizatçılar reyestri rather than trusting self-reported status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCurrentlyListed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly listingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly listingReason?: ActionParam.PrimitiveType<'string'> | null;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly registryEntryId: ActionParam.PrimitiveType<'string'>;

    readonly removalDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly supplierVvgCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Independently recompute whether an operator matches any entry in the etibarsız təchizatçılar reyestri rather than trusting self-reported status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyUnreliableSupplierStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyUnreliableSupplierStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Independently recompute whether an operator matches any entry in the etibarsız təchizatçılar reyestri rather than trusting self-reported status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCurrentlyListed]
 * @param {ActionParam.PrimitiveType<"timestamp">} listingDate
 * @param {ActionParam.PrimitiveType<"string">} [listingReason]
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"string">} registryEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} removalDate
 * @param {ActionParam.PrimitiveType<"string">} supplierVvgCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyUnreliableSupplierStatus extends ActionDefinition<verifyUnreliableSupplierStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyUnreliableSupplierStatus';
    description: 'Independently recompute whether an operator matches any entry in the etibarsız təchizatçılar reyestri rather than trusting self-reported status.';
    displayName: 'Verify Unreliable Supplier Status';
    modifiedEntities: {
      UnreliableSupplierEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyUnreliableSupplierStatus.ParamsDefinition;
    rid: 'ri.action.verify-unreliable-supplier-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-unreliable-supplier-status';

    signatures: verifyUnreliableSupplierStatus.Signatures;
  };
  apiName: 'verifyUnreliableSupplierStatus';
  type: 'action';
  unsanitizedApiName: 'verify-unreliable-supplier-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyUnreliableSupplierStatus: verifyUnreliableSupplierStatus = {
  apiName: 'verifyUnreliableSupplierStatus',
  type: 'action',
  unsanitizedApiName: 'verify-unreliable-supplier-status',
  osdkMetadata: $osdkMetadata,
};
