export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-5412" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-541-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.precinctequipmentpatrollogistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco5412" as const;
export const ONTOLOGY_DISPLAY_NAME = "Precinct Equipment & Patrol Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 5412 police precinct equipment-readiness tracking, patrol-route rostering, and non-weapon supply-order coordination under a governor-gated actor that never uses force, deploys wea" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/precinct-equipment-patrol-logistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PrecinctStation": "entityId",
  "EquipmentUnit": "entityId",
  "PatrolShift": "entityId",
  "SupplyOrder": "entityId",
  "GovernorPolicy": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-equipment-readiness": {
    "objectType": "EquipmentUnit",
    "primaryKey": "entityId"
  },
  "assign-patrol-shift": {
    "objectType": "PatrolShift",
    "primaryKey": "entityId"
  },
  "submit-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "enforce-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
