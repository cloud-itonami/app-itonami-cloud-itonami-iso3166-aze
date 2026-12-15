export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-aze" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.azemarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Aze" as const;
export const ONTOLOGY_DISPLAY_NAME = "Azerbaijan Public-Sector Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Models the regulatory entities, compliance artifacts, and governance actions required for an operator to navigate public-procurement registration and tax/business compliance in the Republic of Azerbai" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/aze-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementTender": "tenderId",
  "OperatorEntity": "operatorId",
  "ComplianceObligation": "obligationId",
  "UnreliableSupplierEntry": "registryEntryId",
  "TaxRegistrationRecord": "registrationId",
  "GovernanceDecision": "decisionId"
} as const;
export const ACTION_BINDINGS = {
  "register-operator-entity": {
    "objectType": "OperatorEntity",
    "primaryKey": "operatorId"
  },
  "verify-unreliable-supplier-status": {
    "objectType": "UnreliableSupplierEntry",
    "primaryKey": "registryEntryId"
  },
  "render-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "submit-tender-participation": {
    "objectType": "ProcurementTender",
    "primaryKey": "tenderId"
  },
  "update-tax-registration-status": {
    "objectType": "TaxRegistrationRecord",
    "primaryKey": "registrationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
