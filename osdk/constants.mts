export const REPO_FULL_NAME = "cloud-itonami/app-itonami-outreach" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-outreach-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.outreachautomation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOutreach" as const;
export const ONTOLOGY_DISPLAY_NAME = "Etzhayyim Sales Outreach Automation" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing LangGraph-driven research-to-draft outreach loops, prospect engagement, and campaign orchestration across the Itonami outreach platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/outreach-automation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProspectRecord": "entityId",
  "ResearchBrief": "entityId",
  "OutreachDraft": "entityId",
  "CampaignSequence": "entityId",
  "OperatorSession": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-research-loop": {
    "objectType": "ResearchBrief",
    "primaryKey": "entityId"
  },
  "generate-draft-iteration": {
    "objectType": "OutreachDraft",
    "primaryKey": "entityId"
  },
  "approve-outreach-draft": {
    "objectType": "OutreachDraft",
    "primaryKey": "entityId"
  },
  "launch-campaign-sequence": {
    "objectType": "CampaignSequence",
    "primaryKey": "entityId"
  },
  "pause-campaign-sequence": {
    "objectType": "CampaignSequence",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
