import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerEquipmentReadiness {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    categoryCode: {
      displayName: 'CategoryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isDeployable: {
      displayName: 'IsDeployable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastInspected: {
      displayName: 'LastInspected';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    readinessScore: {
      displayName: 'ReadinessScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    unitTag: {
      displayName: 'UnitTag';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Records or updates the readiness inspection data for a non-weapon equipment unit, including readiness score and deployability status.
   */
  export interface Params {
    readonly categoryCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeployable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInspected?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly readinessScore: ActionParam.PrimitiveType<'double'>;

    readonly unitTag: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records or updates the readiness inspection data for a non-weapon equipment unit, including readiness score and deployability status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerEquipmentReadiness.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerEquipmentReadiness.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records or updates the readiness inspection data for a non-weapon equipment unit, including readiness score and deployability status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} categoryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeployable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspected]
 * @param {ActionParam.PrimitiveType<"double">} readinessScore
 * @param {ActionParam.PrimitiveType<"string">} unitTag
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerEquipmentReadiness extends ActionDefinition<registerEquipmentReadiness.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerEquipmentReadiness';
    description: 'Records or updates the readiness inspection data for a non-weapon equipment unit, including readiness score and deployability status.';
    displayName: 'Register Equipment Readiness';
    modifiedEntities: {
      EquipmentUnit: {
        created: true;
        modified: false;
      };
    };
    parameters: registerEquipmentReadiness.ParamsDefinition;
    rid: 'ri.action.register-equipment-readiness';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-equipment-readiness';

    signatures: registerEquipmentReadiness.Signatures;
  };
  apiName: 'registerEquipmentReadiness';
  type: 'action';
  unsanitizedApiName: 'register-equipment-readiness';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerEquipmentReadiness: registerEquipmentReadiness = {
  apiName: 'registerEquipmentReadiness',
  type: 'action',
  unsanitizedApiName: 'register-equipment-readiness',
  osdkMetadata: $osdkMetadata,
};
