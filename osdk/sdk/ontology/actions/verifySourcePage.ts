import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifySourcePage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    pageTitleZh: {
      displayName: 'PageTitleZh';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishedDate: {
      displayName: 'PublishedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    retrievedAt: {
      displayName: 'RetrievedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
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
   * Re-retrieve and verify the content of a source page, updating the retrievedAt timestamp and confirming facts remain consistent.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly pageTitleZh: ActionParam.PrimitiveType<'string'>;

    readonly publishedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly retrievedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-retrieve and verify the content of a source page, updating the retrievedAt timestamp and confirming facts remain consistent.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifySourcePage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifySourcePage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-retrieve and verify the content of a source page, updating the retrievedAt timestamp and confirming facts remain consistent.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} pageTitleZh
 * @param {ActionParam.PrimitiveType<"timestamp">} publishedDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [retrievedAt]
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifySourcePage extends ActionDefinition<verifySourcePage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifySourcePage';
    description: 'Re-retrieve and verify the content of a source page, updating the retrievedAt timestamp and confirming facts remain consistent.';
    displayName: 'Verify Source Page';
    modifiedEntities: {
      SourcePage: {
        created: true;
        modified: false;
      };
    };
    parameters: verifySourcePage.ParamsDefinition;
    rid: 'ri.action.verify-source-page';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-source-page';

    signatures: verifySourcePage.Signatures;
  };
  apiName: 'verifySourcePage';
  type: 'action';
  unsanitizedApiName: 'verify-source-page';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifySourcePage: verifySourcePage = {
  apiName: 'verifySourcePage',
  type: 'action',
  unsanitizedApiName: 'verify-source-page',
  osdkMetadata: $osdkMetadata,
};
