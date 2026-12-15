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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-aze under ADR-2608130100 and ADR-0093.",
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

export const objProcurementTender = defineObject({
  apiName: "ProcurementTender",
  displayName: "State Procurement Tender",
  pluralDisplayName: "State Procurement Tenders",
  description: "A public-sector procurement opportunity published on etender.gov.az under the Law On State Procurement (No. 988-VIQ).",
  primaryKeyPropertyApiName: "tenderId",
  titlePropertyApiName: "tenderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tenderId: str(),
    tenderTitle: str(),
    estimatedValueAz: dbl(),
    publicationDate: ts(),
    procurementMethod: str(),
    isUrgent: bool(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Market-Entry Operator",
  pluralDisplayName: "Market-Entry Operators",
  description: "An incorporated business entity (cloud-itonami blueprint fork) seeking to register and bid on public-sector contracts in Azerbaijan.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    legalName: str(),
    vvgCode: str(),
    incorporationDate: ts(),
    isForeignOwned: bool(),
    primaryIsicCode: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Regulatory Compliance Obligation",
  pluralDisplayName: "Regulatory Compliance Obligations",
  description: "A specific legal or regulatory requirement the operator must satisfy to participate in procurement or maintain active registration.",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    legalBasis: str(),
    description: str(),
    deadline: ts(),
    isMandatory: bool(),
    penaltyAz: dbl(),
    tenderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUnreliableSupplierEntry = defineObject({
  apiName: "UnreliableSupplierEntry",
  displayName: "Unreliable Supplier Registry Entry",
  pluralDisplayName: "Unreliable Supplier Registry Entrys",
  description: "An entry in the etibarsız təchizatçılar reyestri (unreliable-supplier registry) per Cabinet of Ministers Decision No. 492 (30.12.2023).",
  primaryKeyPropertyApiName: "registryEntryId",
  titlePropertyApiName: "registryEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryEntryId: str(),
    supplierVvgCode: str(),
    listingDate: ts(),
    removalDate: ts(),
    listingReason: str(),
    isCurrentlyListed: bool(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxRegistrationRecord = defineObject({
  apiName: "TaxRegistrationRecord",
  displayName: "Tax & Business Registration Record",
  pluralDisplayName: "Tax & Business Registration Records",
  description: "A record of local business and tax registration status with the State Tax Service of Azerbaijan.",
  primaryKeyPropertyApiName: "registrationId",
  titlePropertyApiName: "registrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registrationId: str(),
    registrationType: str(),
    registrationDate: ts(),
    status: str(),
    annualRevenueAz: dbl(),
    isValid: bool(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Compliance Governor Decision",
  pluralDisplayName: "Compliance Governor Decisions",
  description: "An independent decision record produced by the Market-Entry Compliance Governor after evaluating operator eligibility.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    evidenceCompleteness: dbl(),
    specBasisVerified: bool(),
    decisionTimestamp: ts(),
    governorVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorParticipatesInTender = defineLink({
  apiName: "operatorParticipatesInTender",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "tenderParticipations",
      displayName: "tenderParticipations",
      pluralDisplayName: "tenderParticipations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementTender,
    metadata: {
      apiName: "participatingOperator",
      displayName: "participatingOperator",
      pluralDisplayName: "participatingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkTenderCarriesObligation = defineLink({
  apiName: "tenderCarriesObligation",
  one: {
    object: objProcurementTender,
    metadata: {
      apiName: "requiredObligations",
      displayName: "requiredObligations",
      pluralDisplayName: "requiredObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "tender",
      displayName: "tender",
      pluralDisplayName: "tender",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tenderId",
});

export const linkOperatorHasTaxRegistration = defineLink({
  apiName: "operatorHasTaxRegistration",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "taxRegistrations",
      displayName: "taxRegistrations",
      pluralDisplayName: "taxRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxRegistrationRecord,
    metadata: {
      apiName: "registeredOperator",
      displayName: "registeredOperator",
      pluralDisplayName: "registeredOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkGovernorEvaluatesOperator = defineLink({
  apiName: "governorEvaluatesOperator",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "evaluatedOperators",
      displayName: "evaluatedOperators",
      pluralDisplayName: "evaluatedOperators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorEntity,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkOperatorCheckedAgainstRegistry = defineLink({
  apiName: "operatorCheckedAgainstRegistry",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "registryMatches",
      displayName: "registryMatches",
      pluralDisplayName: "registryMatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUnreliableSupplierEntry,
    metadata: {
      apiName: "checkedOperator",
      displayName: "checkedOperator",
      pluralDisplayName: "checkedOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const actionRegisterOperatorEntity = defineCreateObjectAction({
  objectType: objOperatorEntity,
  apiName: "register-operator-entity",
  displayName: "Register Operator Entity",
  description: "Create a new market-entry operator entity record with VÖEN validation and initial tax-registration linkage.",
  status: "active",
  parameterConfiguration: {
    operatorId: reqStr(),
    legalName: reqStr(),
    vvgCode: reqStr(),
    incorporationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyUnreliableSupplierStatus = defineCreateObjectAction({
  objectType: objUnreliableSupplierEntry,
  apiName: "verify-unreliable-supplier-status",
  displayName: "Verify Unreliable Supplier Status",
  description: "Independently recompute whether an operator matches any entry in the etibarsız təchizatçılar reyestri rather than trusting self-reported status.",
  status: "active",
  parameterConfiguration: {
    registryEntryId: reqStr(),
    supplierVvgCode: reqStr(),
    listingDate: reqTs(),
    removalDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "render-governance-decision",
  displayName: "Render Compliance Governor Decision",
  description: "Produce an independent Market-Entry Compliance Governor decision evaluating operator eligibility for a procurement opportunity.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    evidenceCompleteness: reqDbl(),
    specBasisVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitTenderParticipation = defineCreateObjectAction({
  objectType: objProcurementTender,
  apiName: "submit-tender-participation",
  displayName: "Submit Tender Participation",
  description: "Link an operator to a procurement tender and initiate the compliance-evidence collection workflow.",
  status: "active",
  parameterConfiguration: {
    tenderId: reqStr(),
    tenderTitle: reqStr(),
    estimatedValueAz: reqDbl(),
    publicationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateTaxRegistrationStatus = defineCreateObjectAction({
  objectType: objTaxRegistrationRecord,
  apiName: "update-tax-registration-status",
  displayName: "Update Tax Registration Status",
  description: "Refresh the validity status of a tax or business registration record based on State Tax Service notifications.",
  status: "active",
  parameterConfiguration: {
    registrationId: reqStr(),
    registrationType: reqStr(),
    registrationDate: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
