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
    campaignName: {
      displayName: 'CampaignName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completionRate: {
      displayName: 'CompletionRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isPaused: {
      displayName: 'IsPaused';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Initiates a new campaign sequence, linking it to a cohort of prospect records and enabling the research-to-draft loop.
   */
  export interface Params {
    readonly campaignName: ActionParam.PrimitiveType<'string'>;

    readonly completionRate: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPaused?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly stepCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new campaign sequence, linking it to a cohort of prospect records and enabling the research-to-draft loop.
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
 * Initiates a new campaign sequence, linking it to a cohort of prospect records and enabling the research-to-draft loop.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} campaignName
 * @param {ActionParam.PrimitiveType<"double">} completionRate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPaused]
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"integer">} stepCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface launchCampaignSequence extends ActionDefinition<launchCampaignSequence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'launchCampaignSequence';
    description: 'Initiates a new campaign sequence, linking it to a cohort of prospect records and enabling the research-to-draft loop.';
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
