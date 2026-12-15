import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitLoadProposal {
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
    equipmentDescription: {
      displayName: 'EquipmentDescription';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposedLoadCurrent: {
      displayName: 'ProposedLoadCurrent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    proposedVoltageClass: {
      displayName: 'ProposedVoltageClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submissionTimestamp: {
      displayName: 'SubmissionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    submitterIdentity: {
      displayName: 'SubmitterIdentity';
      multiplicity: false;
      nullable: true;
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
   * Creates a new load proposal record and triggers the intake stage of the governance pipeline.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentDescription: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposedLoadCurrent: ActionParam.PrimitiveType<'double'>;

    readonly proposedVoltageClass: ActionParam.PrimitiveType<'string'>;

    readonly submissionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly submitterIdentity?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new load proposal record and triggers the intake stage of the governance pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitLoadProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitLoadProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new load proposal record and triggers the intake stage of the governance pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} equipmentDescription
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"double">} proposedLoadCurrent
 * @param {ActionParam.PrimitiveType<"string">} proposedVoltageClass
 * @param {ActionParam.PrimitiveType<"timestamp">} [submissionTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [submitterIdentity]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitLoadProposal extends ActionDefinition<submitLoadProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitLoadProposal';
    description: 'Creates a new load proposal record and triggers the intake stage of the governance pipeline.';
    displayName: 'Submit Load Proposal';
    modifiedEntities: {
      LoadProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitLoadProposal.ParamsDefinition;
    rid: 'ri.action.submit-load-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-load-proposal';

    signatures: submitLoadProposal.Signatures;
  };
  apiName: 'submitLoadProposal';
  type: 'action';
  unsanitizedApiName: 'submit-load-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitLoadProposal: submitLoadProposal = {
  apiName: 'submitLoadProposal',
  type: 'action',
  unsanitizedApiName: 'submit-load-proposal',
  osdkMetadata: $osdkMetadata,
};
