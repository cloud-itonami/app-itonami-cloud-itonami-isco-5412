import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objPrecinctStation = defineObject({
  apiName: "PrecinctStation",
  displayName: "Precinct Station",
  pluralDisplayName: "Precinct Stations",
  description: "A physical police precinct facility that houses equipment, hosts patrol shifts, and coordinates administrative logistics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stationCode: str(),
    regionName: str(),
    capacityPersonnel: int(),
    activeSince: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentUnit = defineObject({
  apiName: "EquipmentUnit",
  displayName: "Equipment Unit",
  pluralDisplayName: "Equipment Units",
  description: "A non-weapon administrative or logistical equipment item tracked for readiness, maintenance, and deployment within a precinct.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitTag: str(),
    categoryCode: str(),
    readinessScore: dbl(),
    lastInspected: ts(),
    isDeployable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPatrolShift = defineObject({
  apiName: "PatrolShift",
  displayName: "Patrol Shift",
  pluralDisplayName: "Patrol Shifts",
  description: "A scheduled patrol shift assignment covering a specific time window and patrol route within a precinct.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shiftId: str(),
    routeCode: str(),
    startWindow: ts(),
    endWindow: ts(),
    assignedOfficerCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A non-weapon supply or administrative logistics order coordinated through the precinct system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    itemDescription: str(),
    quantityRequested: int(),
    submittedAt: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A governance policy record that constrains actor behavior, enforcing the prohibition on force, weapons, arrest, detention, search, seizure, and pursuit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyId: str(),
    policyCategory: str(),
    enforcementLevel: str(),
    lastUpdated: ts(),
    isActive: bool(),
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
  description: "An immutable audit record capturing an action taken by the precinct coordination actor or a human operator.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryId: str(),
    actorId: str(),
    actionType: str(),
    occurredAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStationHousesEquipment = defineLink({
  apiName: "stationHousesEquipment",
  one: {
    object: objPrecinctStation,
    metadata: {
      apiName: "equipmentUnits",
      displayName: "equipmentUnits",
      pluralDisplayName: "equipmentUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentUnit,
    metadata: {
      apiName: "housingStation",
      displayName: "housingStation",
      pluralDisplayName: "housingStation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStationSchedulesShifts = defineLink({
  apiName: "stationSchedulesShifts",
  one: {
    object: objPrecinctStation,
    metadata: {
      apiName: "patrolShifts",
      displayName: "patrolShifts",
      pluralDisplayName: "patrolShifts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatrolShift,
    metadata: {
      apiName: "schedulingStation",
      displayName: "schedulingStation",
      pluralDisplayName: "schedulingStation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStationReceivesOrders = defineLink({
  apiName: "stationReceivesOrders",
  one: {
    object: objPrecinctStation,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "receivingStation",
      displayName: "receivingStation",
      pluralDisplayName: "receivingStation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyConstrainsStation = defineLink({
  apiName: "policyConstrainsStation",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "constrainedStations",
      displayName: "constrainedStations",
      pluralDisplayName: "constrainedStations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrecinctStation,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntryRecordsAction = defineLink({
  apiName: "entryRecordsAction",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedShifts",
      displayName: "recordedShifts",
      pluralDisplayName: "recordedShifts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatrolShift,
    metadata: {
      apiName: "sourceEntry",
      displayName: "sourceEntry",
      pluralDisplayName: "sourceEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterEquipmentReadiness = defineCreateObjectAction({
  objectType: objEquipmentUnit,
  apiName: "register-equipment-readiness",
  displayName: "Register Equipment Readiness",
  description: "Records or updates the readiness inspection data for a non-weapon equipment unit, including readiness score and deployability status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unitTag: reqStr(),
    categoryCode: reqStr(),
    readinessScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignPatrolShift = defineCreateObjectAction({
  objectType: objPatrolShift,
  apiName: "assign-patrol-shift",
  displayName: "Assign Patrol Shift",
  description: "Creates or modifies a patrol shift assignment, setting route, time window, and officer count for a precinct station.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shiftId: reqStr(),
    routeCode: reqStr(),
    startWindow: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "submit-supply-order",
  displayName: "Submit Supply Order",
  description: "Submits a new non-weapon supply or administrative logistics order for coordination and fulfillment tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    itemDescription: reqStr(),
    quantityRequested: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "enforce-governor-policy",
  displayName: "Enforce Governor Policy",
  description: "Activates, deactivates, or updates a governor policy constraint to ensure the actor never uses force, deploys weapons, makes arrests, detains persons, or authorizes searches.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyId: reqStr(),
    policyCategory: reqStr(),
    enforcementLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends a new immutable audit ledger entry recording an action taken by the precinct coordination actor or a human operator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryId: reqStr(),
    actorId: reqStr(),
    actionType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
