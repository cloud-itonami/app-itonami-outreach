import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-outreach under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProspectRecord = defineObject({
  apiName: "ProspectRecord",
  displayName: "Prospect Record",
  pluralDisplayName: "Prospect Records",
  description: "A target entity for outreach engagement, representing a potential business relationship tracked through the research pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    organizationName: str(),
    industrySector: str(),
    engagementScore: dbl(),
    lastContactedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResearchBrief = defineObject({
  apiName: "ResearchBrief",
  displayName: "Research Brief",
  pluralDisplayName: "Research Briefs",
  description: "A LangGraph-generated research artifact containing contextual intelligence about a prospect, used to inform draft generation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    prospectEntityId: str(),
    researchDepth: str(),
    confidenceLevel: dbl(),
    generatedAt: ts(),
    isReviewed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOutreachDraft = defineObject({
  apiName: "OutreachDraft",
  displayName: "Outreach Draft",
  pluralDisplayName: "Outreach Drafts",
  description: "A generated outreach message draft produced by the LangGraph draft loop, pending review and dispatch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    researchBriefEntityId: str(),
    draftVersion: int(),
    toneProfile: str(),
    wordCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCampaignSequence = defineObject({
  apiName: "CampaignSequence",
  displayName: "Campaign Sequence",
  pluralDisplayName: "Campaign Sequences",
  description: "An orchestrated multi-step outreach campaign that chains research, drafting, and dispatch actions across prospect cohorts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignName: str(),
    stepCount: int(),
    completionRate: dbl(),
    startedAt: ts(),
    isPaused: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorSession = defineObject({
  apiName: "OperatorSession",
  displayName: "Operator Session",
  pluralDisplayName: "Operator Sessions",
  description: "A human operator's working session within the outreach appview, tracking actions taken and artifacts reviewed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorHandle: str(),
    sessionDurationMinutes: int(),
    artifactsReviewed: int(),
    startedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProspectHasResearchBrief = defineLink({
  apiName: "prospectHasResearchBrief",
  one: {
    object: objProspectRecord,
    metadata: {
      apiName: "researchBriefs",
      displayName: "researchBriefs",
      pluralDisplayName: "researchBriefs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResearchBrief,
    metadata: {
      apiName: "prospectRecord",
      displayName: "prospectRecord",
      pluralDisplayName: "prospectRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResearchBriefYieldsDraft = defineLink({
  apiName: "researchBriefYieldsDraft",
  one: {
    object: objResearchBrief,
    metadata: {
      apiName: "outreachDrafts",
      displayName: "outreachDrafts",
      pluralDisplayName: "outreachDrafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOutreachDraft,
    metadata: {
      apiName: "researchBrief",
      displayName: "researchBrief",
      pluralDisplayName: "researchBrief",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignCoversProspect = defineLink({
  apiName: "campaignCoversProspect",
  one: {
    object: objCampaignSequence,
    metadata: {
      apiName: "prospectRecords",
      displayName: "prospectRecords",
      pluralDisplayName: "prospectRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProspectRecord,
    metadata: {
      apiName: "campaignSequence",
      displayName: "campaignSequence",
      pluralDisplayName: "campaignSequence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorReviewedDraft = defineLink({
  apiName: "operatorReviewedDraft",
  one: {
    object: objOperatorSession,
    metadata: {
      apiName: "reviewedDrafts",
      displayName: "reviewedDrafts",
      pluralDisplayName: "reviewedDrafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOutreachDraft,
    metadata: {
      apiName: "operatorSession",
      displayName: "operatorSession",
      pluralDisplayName: "operatorSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignOrchestratesDrafts = defineLink({
  apiName: "campaignOrchestratesDrafts",
  one: {
    object: objCampaignSequence,
    metadata: {
      apiName: "orchestratedDrafts",
      displayName: "orchestratedDrafts",
      pluralDisplayName: "orchestratedDrafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOutreachDraft,
    metadata: {
      apiName: "campaignSequence",
      displayName: "campaignSequence",
      pluralDisplayName: "campaignSequence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateResearchLoop = defineCreateObjectAction({
  objectType: objResearchBrief,
  apiName: "initiate-research-loop",
  displayName: "Initiate Research Loop",
  description: "Triggers the LangGraph research pipeline to generate a new research brief for a given prospect.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    prospectEntityId: reqStr(),
    researchDepth: reqStr(),
    confidenceLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateDraftIteration = defineCreateObjectAction({
  objectType: objOutreachDraft,
  apiName: "generate-draft-iteration",
  displayName: "Generate Draft Iteration",
  description: "Produces a new draft version from the most recent research brief, incrementing the draft version counter.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    researchBriefEntityId: reqStr(),
    draftVersion: reqInt(),
    toneProfile: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveOutreachDraft = defineCreateObjectAction({
  objectType: objOutreachDraft,
  apiName: "approve-outreach-draft",
  displayName: "Approve Outreach Draft",
  description: "Marks a draft as approved for dispatch by a human operator, recording approval metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    researchBriefEntityId: reqStr(),
    draftVersion: reqInt(),
    toneProfile: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLaunchCampaignSequence = defineCreateObjectAction({
  objectType: objCampaignSequence,
  apiName: "launch-campaign-sequence",
  displayName: "Launch Campaign Sequence",
  description: "Initiates a new campaign sequence, linking it to a cohort of prospect records and enabling the research-to-draft loop.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignName: reqStr(),
    stepCount: reqInt(),
    completionRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPauseCampaignSequence = defineCreateObjectAction({
  objectType: objCampaignSequence,
  apiName: "pause-campaign-sequence",
  displayName: "Pause Campaign Sequence",
  description: "Suspends an active campaign sequence, halting further research and draft generation steps.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignName: reqStr(),
    stepCount: reqInt(),
    completionRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
