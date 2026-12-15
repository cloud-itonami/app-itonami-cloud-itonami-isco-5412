import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignPatrolShift {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedOfficerCount: {
      displayName: 'AssignedOfficerCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    endWindow: {
      displayName: 'EndWindow';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routeCode: {
      displayName: 'RouteCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shiftId: {
      displayName: 'ShiftId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startWindow: {
      displayName: 'StartWindow';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates or modifies a patrol shift assignment, setting route, time window, and officer count for a precinct station.
   */
  export interface Params {
    readonly assignedOfficerCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endWindow?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly routeCode: ActionParam.PrimitiveType<'string'>;

    readonly shiftId: ActionParam.PrimitiveType<'string'>;

    readonly startWindow: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or modifies a patrol shift assignment, setting route, time window, and officer count for a precinct station.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignPatrolShift.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignPatrolShift.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or modifies a patrol shift assignment, setting route, time window, and officer count for a precinct station.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [assignedOfficerCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [endWindow]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} routeCode
 * @param {ActionParam.PrimitiveType<"string">} shiftId
 * @param {ActionParam.PrimitiveType<"timestamp">} startWindow
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignPatrolShift extends ActionDefinition<assignPatrolShift.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignPatrolShift';
    description: 'Creates or modifies a patrol shift assignment, setting route, time window, and officer count for a precinct station.';
    displayName: 'Assign Patrol Shift';
    modifiedEntities: {
      PatrolShift: {
        created: true;
        modified: false;
      };
    };
    parameters: assignPatrolShift.ParamsDefinition;
    rid: 'ri.action.assign-patrol-shift';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-patrol-shift';

    signatures: assignPatrolShift.Signatures;
  };
  apiName: 'assignPatrolShift';
  type: 'action';
  unsanitizedApiName: 'assign-patrol-shift';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignPatrolShift: assignPatrolShift = {
  apiName: 'assignPatrolShift',
  type: 'action',
  unsanitizedApiName: 'assign-patrol-shift',
  osdkMetadata: $osdkMetadata,
};
