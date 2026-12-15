import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateResearchLoop {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceLevel: {
      displayName: 'ConfidenceLevel';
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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isReviewed: {
      displayName: 'IsReviewed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    prospectEntityId: {
      displayName: 'ProspectEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    researchDepth: {
      displayName: 'ResearchDepth';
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
   * Triggers the LangGraph research pipeline to generate a new research brief for a given prospect.
   */
  export interface Params {
    readonly confidenceLevel: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReviewed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly prospectEntityId: ActionParam.PrimitiveType<'string'>;

    readonly researchDepth: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers the LangGraph research pipeline to generate a new research brief for a given prospect.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateResearchLoop.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateResearchLoop.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers the LangGraph research pipeline to generate a new research brief for a given prospect.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidenceLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReviewed]
 * @param {ActionParam.PrimitiveType<"string">} prospectEntityId
 * @param {ActionParam.PrimitiveType<"string">} researchDepth
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateResearchLoop extends ActionDefinition<initiateResearchLoop.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateResearchLoop';
    description: 'Triggers the LangGraph research pipeline to generate a new research brief for a given prospect.';
    displayName: 'Initiate Research Loop';
    modifiedEntities: {
      ResearchBrief: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateResearchLoop.ParamsDefinition;
    rid: 'ri.action.initiate-research-loop';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-research-loop';

    signatures: initiateResearchLoop.Signatures;
  };
  apiName: 'initiateResearchLoop';
  type: 'action';
  unsanitizedApiName: 'initiate-research-loop';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateResearchLoop: initiateResearchLoop = {
  apiName: 'initiateResearchLoop',
  type: 'action',
  unsanitizedApiName: 'initiate-research-loop',
  osdkMetadata: $osdkMetadata,
};
