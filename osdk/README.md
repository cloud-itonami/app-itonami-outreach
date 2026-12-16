<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-outreach — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-outreach-v1`
- **Display Name**: Itonami Outreach Automation
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `outreachAutomationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `outreachAutomationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `ProspectRecord` (PK: `entityId`) — A single prospect entity tracked through the outreach pipeline, enriched by research loops.
- `ResearchBrief` (PK: `entityId`) — A structured research artifact produced by the LangGraph research loop for a given prospect.
- `OutreachDraft` (PK: `entityId`) — A generated outreach message draft tied to a prospect and research brief iteration.
- `CampaignSequence` (PK: `entityId`) — A multi-step outreach campaign sequence that orchestrates draft delivery across prospects.
- `OperatorSession` (PK: `entityId`) — A session record capturing operator interactions and governance decisions within the outreach system.
