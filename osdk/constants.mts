export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-4719-chn-ccfa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-47-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ccfaindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc4719ChnCc" as const;
export const ONTOLOGY_DISPLAY_NAME = "CCFA Retail Chain-Store Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Read-only reference ontology cataloguing the industry rules, membership facts, and governance structure of the China Chain Store & Franchise Association (CCFA) for federated compliance-fact queries ac" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ccfa-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AssociationBody": "entityId",
  "IndustryRule": "entityId",
  "MembershipRecord": "entityId",
  "SourcePage": "entityId",
  "FederatedPeer": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-source-page": {
    "objectType": "SourcePage",
    "primaryKey": "entityId"
  },
  "register-industry-rule": {
    "objectType": "IndustryRule",
    "primaryKey": "entityId"
  },
  "update-membership-status": {
    "objectType": "MembershipRecord",
    "primaryKey": "entityId"
  },
  "link-federated-peer": {
    "objectType": "FederatedPeer",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
