import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OperatorEntity } from './OperatorEntity.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TaxRegistrationRecord {
  export type PropertyKeys =
    | 'annualRevenueAz'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isValid'
    | 'operatorId'
    | 'registrationDate'
    | 'registrationId'
    | 'registrationType'
    | 'status'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly registeredOperator: $SingleLinkAccessor<OperatorEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnnualRevenueAz'
     */
    readonly annualRevenueAz: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsValid'
     */
    readonly isValid: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorId'
     */
    readonly operatorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationDate'
     */
    readonly registrationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationId'
     */
    readonly registrationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RegistrationType'
     */
    readonly registrationType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TaxRegistrationRecord, TaxRegistrationRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TaxRegistrationRecord.Props = keyof TaxRegistrationRecord.Props,
  > = $Osdk.Instance<TaxRegistrationRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TaxRegistrationRecord.Props = keyof TaxRegistrationRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TaxRegistrationRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TaxRegistrationRecord';
  primaryKeyApiName: 'registrationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TaxRegistrationRecord.ObjectSet;
    props: TaxRegistrationRecord.Props;
    linksType: TaxRegistrationRecord.Links;
    strictProps: TaxRegistrationRecord.StrictProps;
    requiredProps: 'registrationId';
    apiName: 'TaxRegistrationRecord';
    description: 'A record of local business and tax registration status with the State Tax Service of Azerbaijan.';
    displayName: 'Tax & Business Registration Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      registeredOperator: $ObjectMetadata.Link<OperatorEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'registrationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnnualRevenueAz'
       */
      annualRevenueAz: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsValid'
       */
      isValid: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorId'
       */
      operatorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationDate'
       */
      registrationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationId'
       */
      registrationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationType'
       */
      registrationType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TaxRegistrationRecord';
    status: 'ACTIVE';
    titleProperty: 'registrationId';
    type: 'object';
    visibility: undefined;
  };
}

export const TaxRegistrationRecord = {
  type: 'object',
  apiName: 'TaxRegistrationRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'registrationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TaxRegistrationRecord',
  },
} satisfies TaxRegistrationRecord & { internalDoNotUseMetadata: { rid: string } } as TaxRegistrationRecord;
