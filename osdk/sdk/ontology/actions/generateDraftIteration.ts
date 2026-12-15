import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateDraftIteration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    draftVersion: {
      displayName: 'DraftVersion';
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
    researchBriefEntityId: {
      displayName: 'ResearchBriefEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    toneProfile: {
      displayName: 'ToneProfile';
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
    wordCount: {
      displayName: 'WordCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Produces a new draft version from the most recent research brief, incrementing the draft version counter.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftVersion: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly researchBriefEntityId: ActionParam.PrimitiveType<'string'>;

    readonly toneProfile: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wordCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces a new draft version from the most recent research brief, incrementing the draft version counter.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateDraftIteration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateDraftIteration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces a new draft version from the most recent research brief, incrementing the draft version counter.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} draftVersion
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} researchBriefEntityId
 * @param {ActionParam.PrimitiveType<"string">} toneProfile
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [wordCount]
 */
export interface generateDraftIteration extends ActionDefinition<generateDraftIteration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateDraftIteration';
    description: 'Produces a new draft version from the most recent research brief, incrementing the draft version counter.';
    displayName: 'Generate Draft Iteration';
    modifiedEntities: {
      OutreachDraft: {
        created: true;
        modified: false;
      };
    };
    parameters: generateDraftIteration.ParamsDefinition;
    rid: 'ri.action.generate-draft-iteration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-draft-iteration';

    signatures: generateDraftIteration.Signatures;
  };
  apiName: 'generateDraftIteration';
  type: 'action';
  unsanitizedApiName: 'generate-draft-iteration';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateDraftIteration: generateDraftIteration = {
  apiName: 'generateDraftIteration',
  type: 'action',
  unsanitizedApiName: 'generate-draft-iteration',
  osdkMetadata: $osdkMetadata,
};
