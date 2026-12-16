import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProspectRecord = defineObject({
  apiName: "ProspectRecord",
  displayName: "Prospect Record",
  pluralDisplayName: "Prospect Records",
  description: "A single prospect entity tracked through the outreach pipeline, enriched by research loops.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    companyName: str(),
    industryVertical: str(),
    contactEmail: str(),
    engagementScore: dbl(),
    lastResearchTimestamp: ts(),
    isQualified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResearchBrief = defineObject({
  apiName: "ResearchBrief",
  displayName: "Research Brief",
  pluralDisplayName: "Research Briefs",
  description: "A structured research artifact produced by the LangGraph research loop for a given prospect.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    briefVersion: int(),
    researchSummary: str(),
    painPointsIdentified: str(),
    confidenceLevel: dbl(),
    generatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOutreachDraft = defineObject({
  apiName: "OutreachDraft",
  displayName: "Outreach Draft",
  pluralDisplayName: "Outreach Drafts",
  description: "A generated outreach message draft tied to a prospect and research brief iteration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    draftIteration: int(),
    draftContent: str(),
    toneRegister: str(),
    isApproved: bool(),
    approvedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCampaignSequence = defineObject({
  apiName: "CampaignSequence",
  displayName: "Campaign Sequence",
  pluralDisplayName: "Campaign Sequences",
  description: "A multi-step outreach campaign sequence that orchestrates draft delivery across prospects.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sequenceName: str(),
    stepCount: int(),
    currentStep: int(),
    isPaused: bool(),
    launchedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorSession = defineObject({
  apiName: "OperatorSession",
  displayName: "Operator Session",
  pluralDisplayName: "Operator Sessions",
  description: "A session record capturing operator interactions and governance decisions within the outreach system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorId: str(),
    sessionStartedAt: ts(),
    sessionEndedAt: ts(),
    actionsPerformed: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkResearchBriefInformsDraft = defineLink({
  apiName: "researchBriefInformsDraft",
  one: {
    object: objResearchBrief,
    metadata: {
      apiName: "informedDrafts",
      displayName: "informedDrafts",
      pluralDisplayName: "informedDrafts",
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

export const linkOutreachDraftInCampaign = defineLink({
  apiName: "outreachDraftInCampaign",
  one: {
    object: objOutreachDraft,
    metadata: {
      apiName: "campaignDrafts",
      displayName: "campaignDrafts",
      pluralDisplayName: "campaignDrafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCampaignSequence,
    metadata: {
      apiName: "campaignSequence",
      displayName: "campaignSequence",
      pluralDisplayName: "campaignSequence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorSessionOverseesCampaign = defineLink({
  apiName: "operatorSessionOverseesCampaign",
  one: {
    object: objOperatorSession,
    metadata: {
      apiName: "overseenCampaigns",
      displayName: "overseenCampaigns",
      pluralDisplayName: "overseenCampaigns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCampaignSequence,
    metadata: {
      apiName: "operatorSession",
      displayName: "operatorSession",
      pluralDisplayName: "operatorSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProspectRecordInCampaign = defineLink({
  apiName: "prospectRecordInCampaign",
  one: {
    object: objProspectRecord,
    metadata: {
      apiName: "campaignProspects",
      displayName: "campaignProspects",
      pluralDisplayName: "campaignProspects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCampaignSequence,
    metadata: {
      apiName: "campaignSequenceRef5",
      displayName: "campaignSequenceRef5",
      pluralDisplayName: "campaignSequenceRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "outreachAutomationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "outreachAutomationGovernedRecords",
      displayName: "outreachAutomationGovernedRecords",
      pluralDisplayName: "outreachAutomationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProspectRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "outreachAutomationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "outreachAutomationDomainItems",
      displayName: "outreachAutomationDomainItems",
      pluralDisplayName: "outreachAutomationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProspectRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiateResearchLoop = defineCreateObjectAction({
  objectType: objResearchBrief,
  apiName: "initiate-research-loop",
  displayName: "Initiate Research Loop",
  description: "Triggers the LangGraph research loop to generate or regenerate a research brief for a prospect.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    briefVersion: reqInt(),
    researchSummary: reqStr(),
    painPointsIdentified: reqStr(),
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
  description: "Produces a new draft iteration based on the latest research brief for a prospect.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    draftIteration: reqInt(),
    draftContent: reqStr(),
    toneRegister: reqStr(),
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
  description: "Approves a draft for sending, binding the validation digest to execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    draftIteration: reqInt(),
    draftContent: reqStr(),
    toneRegister: reqStr(),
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
  description: "Launches an approved campaign sequence, transitioning it from draft to active state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sequenceName: reqStr(),
    stepCount: reqInt(),
    currentStep: reqInt(),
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
  description: "Pauses an active campaign sequence, halting further draft delivery until resumed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sequenceName: reqStr(),
    stepCount: reqInt(),
    currentStep: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
