import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitTenderParticipation {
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
    estimatedValueAz: {
      displayName: 'EstimatedValueAz';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isUrgent: {
      displayName: 'IsUrgent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    procurementMethod: {
      displayName: 'ProcurementMethod';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    tenderId: {
      displayName: 'TenderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tenderTitle: {
      displayName: 'TenderTitle';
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
   * Link an operator to a procurement tender and initiate the compliance-evidence collection workflow.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedValueAz: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isUrgent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly procurementMethod?: ActionParam.PrimitiveType<'string'> | null;

    readonly publicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly tenderId: ActionParam.PrimitiveType<'string'>;

    readonly tenderTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Link an operator to a procurement tender and initiate the compliance-evidence collection workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitTenderParticipation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitTenderParticipation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Link an operator to a procurement tender and initiate the compliance-evidence collection workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} estimatedValueAz
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isUrgent]
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"string">} [procurementMethod]
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationDate
 * @param {ActionParam.PrimitiveType<"string">} tenderId
 * @param {ActionParam.PrimitiveType<"string">} tenderTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitTenderParticipation extends ActionDefinition<submitTenderParticipation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitTenderParticipation';
    description: 'Link an operator to a procurement tender and initiate the compliance-evidence collection workflow.';
    displayName: 'Submit Tender Participation';
    modifiedEntities: {
      ProcurementTender: {
        created: true;
        modified: false;
      };
    };
    parameters: submitTenderParticipation.ParamsDefinition;
    rid: 'ri.action.submit-tender-participation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-tender-participation';

    signatures: submitTenderParticipation.Signatures;
  };
  apiName: 'submitTenderParticipation';
  type: 'action';
  unsanitizedApiName: 'submit-tender-participation';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitTenderParticipation: submitTenderParticipation = {
  apiName: 'submitTenderParticipation',
  type: 'action',
  unsanitizedApiName: 'submit-tender-participation',
  osdkMetadata: $osdkMetadata,
};
