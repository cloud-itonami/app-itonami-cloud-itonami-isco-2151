export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2151" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-215-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityelectricalengineeringisco2151" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2151" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Electrical Engineers Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 2151 electrical engineering design work, covering circuit assessment, load proposals, safety governance, and audit-ledger operations." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-electrical-engineering-isco-2151-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CircuitAssessment": "entityId",
  "LoadProposal": "entityId",
  "SafetyGovernanceRecord": "entityId",
  "AuditLedgerEntry": "entityId",
  "PhysicalMeasurement": "entityId",
  "OperatorIdentity": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-load-proposal": {
    "objectType": "LoadProposal",
    "primaryKey": "entityId"
  },
  "approve-governance-decision": {
    "objectType": "SafetyGovernanceRecord",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "register-physical-measurement": {
    "objectType": "PhysicalMeasurement",
    "primaryKey": "entityId"
  },
  "activate-operator-identity": {
    "objectType": "OperatorIdentity",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
