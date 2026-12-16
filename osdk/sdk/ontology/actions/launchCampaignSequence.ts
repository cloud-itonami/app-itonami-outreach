import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace launchCampaignSequence {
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
    currentStep: {
      displayName: 'CurrentStep';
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
    isPaused: {
      displayName: 'IsPaused';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    launchedAt: {
      displayName: 'LaunchedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    sequenceName: {
      displayName: 'SequenceName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stepCount: {
      displayName: 'StepCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Launches an approved campaign sequence, transitioning it from draft to active state.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentStep: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPaused?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly launchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sequenceName: ActionParam.PrimitiveType<'string'>;

    readonly stepCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Launches an approved campaign sequence, transitioning it from draft to active state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: launchCampaignSequence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<launchCampaignSequence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Launches an approved campaign sequence, transitioning it from draft to active state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} currentStep
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPaused]
 * @param {ActionParam.PrimitiveType<"timestamp">} [launchedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sequenceName
 * @param {ActionParam.PrimitiveType<"integer">} stepCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface launchCampaignSequence extends ActionDefinition<launchCampaignSequence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'launchCampaignSequence';
    description: 'Launches an approved campaign sequence, transitioning it from draft to active state.';
    displayName: 'Launch Campaign Sequence';
    modifiedEntities: {
      CampaignSequence: {
        created: true;
        modified: false;
      };
    };
    parameters: launchCampaignSequence.ParamsDefinition;
    rid: 'ri.action.launch-campaign-sequence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'launch-campaign-sequence';

    signatures: launchCampaignSequence.Signatures;
  };
  apiName: 'launchCampaignSequence';
  type: 'action';
  unsanitizedApiName: 'launch-campaign-sequence';
  osdkMetadata: typeof $osdkMetadata;
}

export const launchCampaignSequence: launchCampaignSequence = {
  apiName: 'launchCampaignSequence',
  type: 'action',
  unsanitizedApiName: 'launch-campaign-sequence',
  osdkMetadata: $osdkMetadata,
};
