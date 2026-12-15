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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2151 under ADR-2608130100 and ADR-0093.",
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

export const objCircuitAssessment = defineObject({
  apiName: "CircuitAssessment",
  displayName: "Circuit Assessment",
  pluralDisplayName: "Circuit Assessments",
  description: "A registered electrical circuit with ampacity rating, voltage class, and physical topology used as the basis for load proposals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    circuitDesignation: str(),
    ampacityRating: dbl(),
    voltageClass: str(),
    topologyType: str(),
    lastInspectionDate: ts(),
    isEnergized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLoadProposal = defineObject({
  apiName: "LoadProposal",
  displayName: "Load Proposal",
  pluralDisplayName: "Load Proposals",
  description: "A proposed electrical load or equipment addition submitted for governance review against circuit constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposedLoadCurrent: dbl(),
    proposedVoltageClass: str(),
    equipmentDescription: str(),
    submitterIdentity: str(),
    submissionTimestamp: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyGovernanceRecord = defineObject({
  apiName: "SafetyGovernanceRecord",
  displayName: "Safety Governance Record",
  pluralDisplayName: "Safety Governance Records",
  description: "A governance decision record capturing the outcome of the intake-advise-govern-decide pipeline for a load proposal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    governorVersion: str(),
    humanApprovalRequired: bool(),
    decisionTimestamp: ts(),
    invariantViolations: int(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable append-only ledger entry recording a state transition or operation in the governance pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    actorIdentity: str(),
    entryTimestamp: ts(),
    payloadHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicalMeasurement = defineObject({
  apiName: "PhysicalMeasurement",
  displayName: "Physical Measurement",
  pluralDisplayName: "Physical Measurements",
  description: "A measurement probe result from the physical-AI bot (physai_measure.py) validating circuit or load parameters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    measuredCurrent: dbl(),
    measuredVoltage: dbl(),
    measurementTimestamp: ts(),
    probeStatus: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorIdentity = defineObject({
  apiName: "OperatorIdentity",
  displayName: "Operator Identity",
  pluralDisplayName: "Operator Identitys",
  description: "A registered operator or engineer identity used for authentication and role assignment in the governance pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    roleAssignment: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    iscoCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCircuitAssessmentHasLoadProposal = defineLink({
  apiName: "circuitAssessmentHasLoadProposal",
  one: {
    object: objCircuitAssessment,
    metadata: {
      apiName: "loadProposals",
      displayName: "loadProposals",
      pluralDisplayName: "loadProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLoadProposal,
    metadata: {
      apiName: "circuitAssessment",
      displayName: "circuitAssessment",
      pluralDisplayName: "circuitAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLoadProposalHasGovernanceRecord = defineLink({
  apiName: "loadProposalHasGovernanceRecord",
  one: {
    object: objLoadProposal,
    metadata: {
      apiName: "governanceRecords",
      displayName: "governanceRecords",
      pluralDisplayName: "governanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyGovernanceRecord,
    metadata: {
      apiName: "loadProposal",
      displayName: "loadProposal",
      pluralDisplayName: "loadProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyGovernanceRecordHasLedgerEntry = defineLink({
  apiName: "safetyGovernanceRecordHasLedgerEntry",
  one: {
    object: objSafetyGovernanceRecord,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "safetyGovernanceRecord",
      displayName: "safetyGovernanceRecord",
      pluralDisplayName: "safetyGovernanceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLoadProposalHasPhysicalMeasurement = defineLink({
  apiName: "loadProposalHasPhysicalMeasurement",
  one: {
    object: objLoadProposal,
    metadata: {
      apiName: "physicalMeasurements",
      displayName: "physicalMeasurements",
      pluralDisplayName: "physicalMeasurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhysicalMeasurement,
    metadata: {
      apiName: "loadProposal",
      displayName: "loadProposal",
      pluralDisplayName: "loadProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorIdentityPerformsGovernance = defineLink({
  apiName: "operatorIdentityPerformsGovernance",
  one: {
    object: objOperatorIdentity,
    metadata: {
      apiName: "governanceRecords",
      displayName: "governanceRecords",
      pluralDisplayName: "governanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyGovernanceRecord,
    metadata: {
      apiName: "operatorIdentity",
      displayName: "operatorIdentity",
      pluralDisplayName: "operatorIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitLoadProposal = defineCreateObjectAction({
  objectType: objLoadProposal,
  apiName: "submit-load-proposal",
  displayName: "Submit Load Proposal",
  description: "Creates a new load proposal record and triggers the intake stage of the governance pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedLoadCurrent: reqDbl(),
    proposedVoltageClass: reqStr(),
    equipmentDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernanceDecision = defineCreateObjectAction({
  objectType: objSafetyGovernanceRecord,
  apiName: "approve-governance-decision",
  displayName: "Approve Governance Decision",
  description: "Records human-approval of a governance decision, transitioning the record from hold to commit or reject.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    governorVersion: reqStr(),
    humanApprovalRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable entry to the audit ledger capturing a state transition or operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    actorIdentity: reqStr(),
    entryTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterPhysicalMeasurement = defineCreateObjectAction({
  objectType: objPhysicalMeasurement,
  apiName: "register-physical-measurement",
  displayName: "Register Physical Measurement",
  description: "Registers a new measurement probe result from the physical-AI bot for validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    measuredCurrent: reqDbl(),
    measuredVoltage: reqDbl(),
    measurementTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateOperatorIdentity = defineCreateObjectAction({
  objectType: objOperatorIdentity,
  apiName: "activate-operator-identity",
  displayName: "Activate Operator Identity",
  description: "Activates a registered operator identity and assigns a governance role.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displayName: reqStr(),
    roleAssignment: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
