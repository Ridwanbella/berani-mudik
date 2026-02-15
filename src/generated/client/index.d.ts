
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Event
 * 
 */
export type Event = $Result.DefaultSelection<Prisma.$EventPayload>
/**
 * Model Destination
 * 
 */
export type Destination = $Result.DefaultSelection<Prisma.$DestinationPayload>
/**
 * Model Armada
 * 
 */
export type Armada = $Result.DefaultSelection<Prisma.$ArmadaPayload>
/**
 * Model Bus
 * 
 */
export type Bus = $Result.DefaultSelection<Prisma.$BusPayload>
/**
 * Model AppConfig
 * 
 */
export type AppConfig = $Result.DefaultSelection<Prisma.$AppConfigPayload>
/**
 * Model Registrant
 * 
 */
export type Registrant = $Result.DefaultSelection<Prisma.$RegistrantPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Events
 * const events = await prisma.event.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Events
   * const events = await prisma.event.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.event`: Exposes CRUD operations for the **Event** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Events
    * const events = await prisma.event.findMany()
    * ```
    */
  get event(): Prisma.EventDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.destination`: Exposes CRUD operations for the **Destination** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Destinations
    * const destinations = await prisma.destination.findMany()
    * ```
    */
  get destination(): Prisma.DestinationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.armada`: Exposes CRUD operations for the **Armada** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Armadas
    * const armadas = await prisma.armada.findMany()
    * ```
    */
  get armada(): Prisma.ArmadaDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.bus`: Exposes CRUD operations for the **Bus** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Buses
    * const buses = await prisma.bus.findMany()
    * ```
    */
  get bus(): Prisma.BusDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.appConfig`: Exposes CRUD operations for the **AppConfig** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AppConfigs
    * const appConfigs = await prisma.appConfig.findMany()
    * ```
    */
  get appConfig(): Prisma.AppConfigDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.registrant`: Exposes CRUD operations for the **Registrant** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Registrants
    * const registrants = await prisma.registrant.findMany()
    * ```
    */
  get registrant(): Prisma.RegistrantDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.2
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Event: 'Event',
    Destination: 'Destination',
    Armada: 'Armada',
    Bus: 'Bus',
    AppConfig: 'AppConfig',
    Registrant: 'Registrant'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "event" | "destination" | "armada" | "bus" | "appConfig" | "registrant"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Event: {
        payload: Prisma.$EventPayload<ExtArgs>
        fields: Prisma.EventFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EventFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EventFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          findFirst: {
            args: Prisma.EventFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EventFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          findMany: {
            args: Prisma.EventFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>[]
          }
          create: {
            args: Prisma.EventCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          createMany: {
            args: Prisma.EventCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EventCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>[]
          }
          delete: {
            args: Prisma.EventDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          update: {
            args: Prisma.EventUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          deleteMany: {
            args: Prisma.EventDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EventUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.EventUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>[]
          }
          upsert: {
            args: Prisma.EventUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          aggregate: {
            args: Prisma.EventAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEvent>
          }
          groupBy: {
            args: Prisma.EventGroupByArgs<ExtArgs>
            result: $Utils.Optional<EventGroupByOutputType>[]
          }
          count: {
            args: Prisma.EventCountArgs<ExtArgs>
            result: $Utils.Optional<EventCountAggregateOutputType> | number
          }
        }
      }
      Destination: {
        payload: Prisma.$DestinationPayload<ExtArgs>
        fields: Prisma.DestinationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DestinationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DestinationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DestinationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DestinationPayload>
          }
          findFirst: {
            args: Prisma.DestinationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DestinationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DestinationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DestinationPayload>
          }
          findMany: {
            args: Prisma.DestinationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DestinationPayload>[]
          }
          create: {
            args: Prisma.DestinationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DestinationPayload>
          }
          createMany: {
            args: Prisma.DestinationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DestinationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DestinationPayload>[]
          }
          delete: {
            args: Prisma.DestinationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DestinationPayload>
          }
          update: {
            args: Prisma.DestinationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DestinationPayload>
          }
          deleteMany: {
            args: Prisma.DestinationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DestinationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DestinationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DestinationPayload>[]
          }
          upsert: {
            args: Prisma.DestinationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DestinationPayload>
          }
          aggregate: {
            args: Prisma.DestinationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDestination>
          }
          groupBy: {
            args: Prisma.DestinationGroupByArgs<ExtArgs>
            result: $Utils.Optional<DestinationGroupByOutputType>[]
          }
          count: {
            args: Prisma.DestinationCountArgs<ExtArgs>
            result: $Utils.Optional<DestinationCountAggregateOutputType> | number
          }
        }
      }
      Armada: {
        payload: Prisma.$ArmadaPayload<ExtArgs>
        fields: Prisma.ArmadaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ArmadaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArmadaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ArmadaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArmadaPayload>
          }
          findFirst: {
            args: Prisma.ArmadaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArmadaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ArmadaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArmadaPayload>
          }
          findMany: {
            args: Prisma.ArmadaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArmadaPayload>[]
          }
          create: {
            args: Prisma.ArmadaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArmadaPayload>
          }
          createMany: {
            args: Prisma.ArmadaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ArmadaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArmadaPayload>[]
          }
          delete: {
            args: Prisma.ArmadaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArmadaPayload>
          }
          update: {
            args: Prisma.ArmadaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArmadaPayload>
          }
          deleteMany: {
            args: Prisma.ArmadaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ArmadaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ArmadaUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArmadaPayload>[]
          }
          upsert: {
            args: Prisma.ArmadaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArmadaPayload>
          }
          aggregate: {
            args: Prisma.ArmadaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateArmada>
          }
          groupBy: {
            args: Prisma.ArmadaGroupByArgs<ExtArgs>
            result: $Utils.Optional<ArmadaGroupByOutputType>[]
          }
          count: {
            args: Prisma.ArmadaCountArgs<ExtArgs>
            result: $Utils.Optional<ArmadaCountAggregateOutputType> | number
          }
        }
      }
      Bus: {
        payload: Prisma.$BusPayload<ExtArgs>
        fields: Prisma.BusFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BusFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BusPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BusFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BusPayload>
          }
          findFirst: {
            args: Prisma.BusFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BusPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BusFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BusPayload>
          }
          findMany: {
            args: Prisma.BusFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BusPayload>[]
          }
          create: {
            args: Prisma.BusCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BusPayload>
          }
          createMany: {
            args: Prisma.BusCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BusCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BusPayload>[]
          }
          delete: {
            args: Prisma.BusDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BusPayload>
          }
          update: {
            args: Prisma.BusUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BusPayload>
          }
          deleteMany: {
            args: Prisma.BusDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BusUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BusUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BusPayload>[]
          }
          upsert: {
            args: Prisma.BusUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BusPayload>
          }
          aggregate: {
            args: Prisma.BusAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBus>
          }
          groupBy: {
            args: Prisma.BusGroupByArgs<ExtArgs>
            result: $Utils.Optional<BusGroupByOutputType>[]
          }
          count: {
            args: Prisma.BusCountArgs<ExtArgs>
            result: $Utils.Optional<BusCountAggregateOutputType> | number
          }
        }
      }
      AppConfig: {
        payload: Prisma.$AppConfigPayload<ExtArgs>
        fields: Prisma.AppConfigFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AppConfigFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppConfigPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AppConfigFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppConfigPayload>
          }
          findFirst: {
            args: Prisma.AppConfigFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppConfigPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AppConfigFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppConfigPayload>
          }
          findMany: {
            args: Prisma.AppConfigFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppConfigPayload>[]
          }
          create: {
            args: Prisma.AppConfigCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppConfigPayload>
          }
          createMany: {
            args: Prisma.AppConfigCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AppConfigCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppConfigPayload>[]
          }
          delete: {
            args: Prisma.AppConfigDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppConfigPayload>
          }
          update: {
            args: Prisma.AppConfigUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppConfigPayload>
          }
          deleteMany: {
            args: Prisma.AppConfigDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AppConfigUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AppConfigUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppConfigPayload>[]
          }
          upsert: {
            args: Prisma.AppConfigUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppConfigPayload>
          }
          aggregate: {
            args: Prisma.AppConfigAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAppConfig>
          }
          groupBy: {
            args: Prisma.AppConfigGroupByArgs<ExtArgs>
            result: $Utils.Optional<AppConfigGroupByOutputType>[]
          }
          count: {
            args: Prisma.AppConfigCountArgs<ExtArgs>
            result: $Utils.Optional<AppConfigCountAggregateOutputType> | number
          }
        }
      }
      Registrant: {
        payload: Prisma.$RegistrantPayload<ExtArgs>
        fields: Prisma.RegistrantFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RegistrantFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegistrantPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RegistrantFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegistrantPayload>
          }
          findFirst: {
            args: Prisma.RegistrantFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegistrantPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RegistrantFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegistrantPayload>
          }
          findMany: {
            args: Prisma.RegistrantFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegistrantPayload>[]
          }
          create: {
            args: Prisma.RegistrantCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegistrantPayload>
          }
          createMany: {
            args: Prisma.RegistrantCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RegistrantCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegistrantPayload>[]
          }
          delete: {
            args: Prisma.RegistrantDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegistrantPayload>
          }
          update: {
            args: Prisma.RegistrantUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegistrantPayload>
          }
          deleteMany: {
            args: Prisma.RegistrantDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RegistrantUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RegistrantUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegistrantPayload>[]
          }
          upsert: {
            args: Prisma.RegistrantUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegistrantPayload>
          }
          aggregate: {
            args: Prisma.RegistrantAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRegistrant>
          }
          groupBy: {
            args: Prisma.RegistrantGroupByArgs<ExtArgs>
            result: $Utils.Optional<RegistrantGroupByOutputType>[]
          }
          count: {
            args: Prisma.RegistrantCountArgs<ExtArgs>
            result: $Utils.Optional<RegistrantCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    event?: EventOmit
    destination?: DestinationOmit
    armada?: ArmadaOmit
    bus?: BusOmit
    appConfig?: AppConfigOmit
    registrant?: RegistrantOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type EventCountOutputType
   */

  export type EventCountOutputType = {
    destinations: number
    registrants: number
  }

  export type EventCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    destinations?: boolean | EventCountOutputTypeCountDestinationsArgs
    registrants?: boolean | EventCountOutputTypeCountRegistrantsArgs
  }

  // Custom InputTypes
  /**
   * EventCountOutputType without action
   */
  export type EventCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventCountOutputType
     */
    select?: EventCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * EventCountOutputType without action
   */
  export type EventCountOutputTypeCountDestinationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DestinationWhereInput
  }

  /**
   * EventCountOutputType without action
   */
  export type EventCountOutputTypeCountRegistrantsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RegistrantWhereInput
  }


  /**
   * Count Type DestinationCountOutputType
   */

  export type DestinationCountOutputType = {
    armadas: number
    buses: number
  }

  export type DestinationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    armadas?: boolean | DestinationCountOutputTypeCountArmadasArgs
    buses?: boolean | DestinationCountOutputTypeCountBusesArgs
  }

  // Custom InputTypes
  /**
   * DestinationCountOutputType without action
   */
  export type DestinationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DestinationCountOutputType
     */
    select?: DestinationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DestinationCountOutputType without action
   */
  export type DestinationCountOutputTypeCountArmadasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArmadaWhereInput
  }

  /**
   * DestinationCountOutputType without action
   */
  export type DestinationCountOutputTypeCountBusesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BusWhereInput
  }


  /**
   * Count Type ArmadaCountOutputType
   */

  export type ArmadaCountOutputType = {
    buses: number
  }

  export type ArmadaCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    buses?: boolean | ArmadaCountOutputTypeCountBusesArgs
  }

  // Custom InputTypes
  /**
   * ArmadaCountOutputType without action
   */
  export type ArmadaCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArmadaCountOutputType
     */
    select?: ArmadaCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ArmadaCountOutputType without action
   */
  export type ArmadaCountOutputTypeCountBusesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BusWhereInput
  }


  /**
   * Count Type BusCountOutputType
   */

  export type BusCountOutputType = {
    registrants: number
  }

  export type BusCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    registrants?: boolean | BusCountOutputTypeCountRegistrantsArgs
  }

  // Custom InputTypes
  /**
   * BusCountOutputType without action
   */
  export type BusCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BusCountOutputType
     */
    select?: BusCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * BusCountOutputType without action
   */
  export type BusCountOutputTypeCountRegistrantsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RegistrantWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Event
   */

  export type AggregateEvent = {
    _count: EventCountAggregateOutputType | null
    _avg: EventAvgAggregateOutputType | null
    _sum: EventSumAggregateOutputType | null
    _min: EventMinAggregateOutputType | null
    _max: EventMaxAggregateOutputType | null
  }

  export type EventAvgAggregateOutputType = {
    id: number | null
  }

  export type EventSumAggregateOutputType = {
    id: number | null
  }

  export type EventMinAggregateOutputType = {
    id: number | null
    name: string | null
    startDate: Date | null
    endDate: Date | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    cancellationDeadline: Date | null
    departureDate: Date | null
  }

  export type EventMaxAggregateOutputType = {
    id: number | null
    name: string | null
    startDate: Date | null
    endDate: Date | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    cancellationDeadline: Date | null
    departureDate: Date | null
  }

  export type EventCountAggregateOutputType = {
    id: number
    name: number
    startDate: number
    endDate: number
    isActive: number
    createdAt: number
    updatedAt: number
    cancellationDeadline: number
    departureDate: number
    _all: number
  }


  export type EventAvgAggregateInputType = {
    id?: true
  }

  export type EventSumAggregateInputType = {
    id?: true
  }

  export type EventMinAggregateInputType = {
    id?: true
    name?: true
    startDate?: true
    endDate?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    cancellationDeadline?: true
    departureDate?: true
  }

  export type EventMaxAggregateInputType = {
    id?: true
    name?: true
    startDate?: true
    endDate?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    cancellationDeadline?: true
    departureDate?: true
  }

  export type EventCountAggregateInputType = {
    id?: true
    name?: true
    startDate?: true
    endDate?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    cancellationDeadline?: true
    departureDate?: true
    _all?: true
  }

  export type EventAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Event to aggregate.
     */
    where?: EventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Events to fetch.
     */
    orderBy?: EventOrderByWithRelationInput | EventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: EventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Events from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Events.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Events
    **/
    _count?: true | EventCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: EventAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: EventSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EventMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EventMaxAggregateInputType
  }

  export type GetEventAggregateType<T extends EventAggregateArgs> = {
        [P in keyof T & keyof AggregateEvent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEvent[P]>
      : GetScalarType<T[P], AggregateEvent[P]>
  }




  export type EventGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EventWhereInput
    orderBy?: EventOrderByWithAggregationInput | EventOrderByWithAggregationInput[]
    by: EventScalarFieldEnum[] | EventScalarFieldEnum
    having?: EventScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EventCountAggregateInputType | true
    _avg?: EventAvgAggregateInputType
    _sum?: EventSumAggregateInputType
    _min?: EventMinAggregateInputType
    _max?: EventMaxAggregateInputType
  }

  export type EventGroupByOutputType = {
    id: number
    name: string
    startDate: Date
    endDate: Date
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    cancellationDeadline: Date | null
    departureDate: Date | null
    _count: EventCountAggregateOutputType | null
    _avg: EventAvgAggregateOutputType | null
    _sum: EventSumAggregateOutputType | null
    _min: EventMinAggregateOutputType | null
    _max: EventMaxAggregateOutputType | null
  }

  type GetEventGroupByPayload<T extends EventGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EventGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EventGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EventGroupByOutputType[P]>
            : GetScalarType<T[P], EventGroupByOutputType[P]>
        }
      >
    >


  export type EventSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    startDate?: boolean
    endDate?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    cancellationDeadline?: boolean
    departureDate?: boolean
    destinations?: boolean | Event$destinationsArgs<ExtArgs>
    registrants?: boolean | Event$registrantsArgs<ExtArgs>
    _count?: boolean | EventCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["event"]>

  export type EventSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    startDate?: boolean
    endDate?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    cancellationDeadline?: boolean
    departureDate?: boolean
  }, ExtArgs["result"]["event"]>

  export type EventSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    startDate?: boolean
    endDate?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    cancellationDeadline?: boolean
    departureDate?: boolean
  }, ExtArgs["result"]["event"]>

  export type EventSelectScalar = {
    id?: boolean
    name?: boolean
    startDate?: boolean
    endDate?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    cancellationDeadline?: boolean
    departureDate?: boolean
  }

  export type EventOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "startDate" | "endDate" | "isActive" | "createdAt" | "updatedAt" | "cancellationDeadline" | "departureDate", ExtArgs["result"]["event"]>
  export type EventInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    destinations?: boolean | Event$destinationsArgs<ExtArgs>
    registrants?: boolean | Event$registrantsArgs<ExtArgs>
    _count?: boolean | EventCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type EventIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type EventIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $EventPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Event"
    objects: {
      destinations: Prisma.$DestinationPayload<ExtArgs>[]
      registrants: Prisma.$RegistrantPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      startDate: Date
      endDate: Date
      isActive: boolean
      createdAt: Date
      updatedAt: Date
      cancellationDeadline: Date | null
      departureDate: Date | null
    }, ExtArgs["result"]["event"]>
    composites: {}
  }

  type EventGetPayload<S extends boolean | null | undefined | EventDefaultArgs> = $Result.GetResult<Prisma.$EventPayload, S>

  type EventCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<EventFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EventCountAggregateInputType | true
    }

  export interface EventDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Event'], meta: { name: 'Event' } }
    /**
     * Find zero or one Event that matches the filter.
     * @param {EventFindUniqueArgs} args - Arguments to find a Event
     * @example
     * // Get one Event
     * const event = await prisma.event.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EventFindUniqueArgs>(args: SelectSubset<T, EventFindUniqueArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Event that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EventFindUniqueOrThrowArgs} args - Arguments to find a Event
     * @example
     * // Get one Event
     * const event = await prisma.event.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EventFindUniqueOrThrowArgs>(args: SelectSubset<T, EventFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Event that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventFindFirstArgs} args - Arguments to find a Event
     * @example
     * // Get one Event
     * const event = await prisma.event.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EventFindFirstArgs>(args?: SelectSubset<T, EventFindFirstArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Event that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventFindFirstOrThrowArgs} args - Arguments to find a Event
     * @example
     * // Get one Event
     * const event = await prisma.event.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EventFindFirstOrThrowArgs>(args?: SelectSubset<T, EventFindFirstOrThrowArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Events that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Events
     * const events = await prisma.event.findMany()
     * 
     * // Get first 10 Events
     * const events = await prisma.event.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const eventWithIdOnly = await prisma.event.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends EventFindManyArgs>(args?: SelectSubset<T, EventFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Event.
     * @param {EventCreateArgs} args - Arguments to create a Event.
     * @example
     * // Create one Event
     * const Event = await prisma.event.create({
     *   data: {
     *     // ... data to create a Event
     *   }
     * })
     * 
     */
    create<T extends EventCreateArgs>(args: SelectSubset<T, EventCreateArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Events.
     * @param {EventCreateManyArgs} args - Arguments to create many Events.
     * @example
     * // Create many Events
     * const event = await prisma.event.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends EventCreateManyArgs>(args?: SelectSubset<T, EventCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Events and returns the data saved in the database.
     * @param {EventCreateManyAndReturnArgs} args - Arguments to create many Events.
     * @example
     * // Create many Events
     * const event = await prisma.event.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Events and only return the `id`
     * const eventWithIdOnly = await prisma.event.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends EventCreateManyAndReturnArgs>(args?: SelectSubset<T, EventCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Event.
     * @param {EventDeleteArgs} args - Arguments to delete one Event.
     * @example
     * // Delete one Event
     * const Event = await prisma.event.delete({
     *   where: {
     *     // ... filter to delete one Event
     *   }
     * })
     * 
     */
    delete<T extends EventDeleteArgs>(args: SelectSubset<T, EventDeleteArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Event.
     * @param {EventUpdateArgs} args - Arguments to update one Event.
     * @example
     * // Update one Event
     * const event = await prisma.event.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends EventUpdateArgs>(args: SelectSubset<T, EventUpdateArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Events.
     * @param {EventDeleteManyArgs} args - Arguments to filter Events to delete.
     * @example
     * // Delete a few Events
     * const { count } = await prisma.event.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends EventDeleteManyArgs>(args?: SelectSubset<T, EventDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Events.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Events
     * const event = await prisma.event.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends EventUpdateManyArgs>(args: SelectSubset<T, EventUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Events and returns the data updated in the database.
     * @param {EventUpdateManyAndReturnArgs} args - Arguments to update many Events.
     * @example
     * // Update many Events
     * const event = await prisma.event.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Events and only return the `id`
     * const eventWithIdOnly = await prisma.event.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends EventUpdateManyAndReturnArgs>(args: SelectSubset<T, EventUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Event.
     * @param {EventUpsertArgs} args - Arguments to update or create a Event.
     * @example
     * // Update or create a Event
     * const event = await prisma.event.upsert({
     *   create: {
     *     // ... data to create a Event
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Event we want to update
     *   }
     * })
     */
    upsert<T extends EventUpsertArgs>(args: SelectSubset<T, EventUpsertArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Events.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventCountArgs} args - Arguments to filter Events to count.
     * @example
     * // Count the number of Events
     * const count = await prisma.event.count({
     *   where: {
     *     // ... the filter for the Events we want to count
     *   }
     * })
    **/
    count<T extends EventCountArgs>(
      args?: Subset<T, EventCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EventCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Event.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EventAggregateArgs>(args: Subset<T, EventAggregateArgs>): Prisma.PrismaPromise<GetEventAggregateType<T>>

    /**
     * Group by Event.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends EventGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EventGroupByArgs['orderBy'] }
        : { orderBy?: EventGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, EventGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEventGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Event model
   */
  readonly fields: EventFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Event.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EventClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    destinations<T extends Event$destinationsArgs<ExtArgs> = {}>(args?: Subset<T, Event$destinationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DestinationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    registrants<T extends Event$registrantsArgs<ExtArgs> = {}>(args?: Subset<T, Event$registrantsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RegistrantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Event model
   */
  interface EventFieldRefs {
    readonly id: FieldRef<"Event", 'Int'>
    readonly name: FieldRef<"Event", 'String'>
    readonly startDate: FieldRef<"Event", 'DateTime'>
    readonly endDate: FieldRef<"Event", 'DateTime'>
    readonly isActive: FieldRef<"Event", 'Boolean'>
    readonly createdAt: FieldRef<"Event", 'DateTime'>
    readonly updatedAt: FieldRef<"Event", 'DateTime'>
    readonly cancellationDeadline: FieldRef<"Event", 'DateTime'>
    readonly departureDate: FieldRef<"Event", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Event findUnique
   */
  export type EventFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter, which Event to fetch.
     */
    where: EventWhereUniqueInput
  }

  /**
   * Event findUniqueOrThrow
   */
  export type EventFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter, which Event to fetch.
     */
    where: EventWhereUniqueInput
  }

  /**
   * Event findFirst
   */
  export type EventFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter, which Event to fetch.
     */
    where?: EventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Events to fetch.
     */
    orderBy?: EventOrderByWithRelationInput | EventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Events.
     */
    cursor?: EventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Events from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Events.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Events.
     */
    distinct?: EventScalarFieldEnum | EventScalarFieldEnum[]
  }

  /**
   * Event findFirstOrThrow
   */
  export type EventFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter, which Event to fetch.
     */
    where?: EventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Events to fetch.
     */
    orderBy?: EventOrderByWithRelationInput | EventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Events.
     */
    cursor?: EventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Events from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Events.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Events.
     */
    distinct?: EventScalarFieldEnum | EventScalarFieldEnum[]
  }

  /**
   * Event findMany
   */
  export type EventFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter, which Events to fetch.
     */
    where?: EventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Events to fetch.
     */
    orderBy?: EventOrderByWithRelationInput | EventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Events.
     */
    cursor?: EventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Events from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Events.
     */
    skip?: number
    distinct?: EventScalarFieldEnum | EventScalarFieldEnum[]
  }

  /**
   * Event create
   */
  export type EventCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * The data needed to create a Event.
     */
    data: XOR<EventCreateInput, EventUncheckedCreateInput>
  }

  /**
   * Event createMany
   */
  export type EventCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Events.
     */
    data: EventCreateManyInput | EventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Event createManyAndReturn
   */
  export type EventCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * The data used to create many Events.
     */
    data: EventCreateManyInput | EventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Event update
   */
  export type EventUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * The data needed to update a Event.
     */
    data: XOR<EventUpdateInput, EventUncheckedUpdateInput>
    /**
     * Choose, which Event to update.
     */
    where: EventWhereUniqueInput
  }

  /**
   * Event updateMany
   */
  export type EventUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Events.
     */
    data: XOR<EventUpdateManyMutationInput, EventUncheckedUpdateManyInput>
    /**
     * Filter which Events to update
     */
    where?: EventWhereInput
    /**
     * Limit how many Events to update.
     */
    limit?: number
  }

  /**
   * Event updateManyAndReturn
   */
  export type EventUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * The data used to update Events.
     */
    data: XOR<EventUpdateManyMutationInput, EventUncheckedUpdateManyInput>
    /**
     * Filter which Events to update
     */
    where?: EventWhereInput
    /**
     * Limit how many Events to update.
     */
    limit?: number
  }

  /**
   * Event upsert
   */
  export type EventUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * The filter to search for the Event to update in case it exists.
     */
    where: EventWhereUniqueInput
    /**
     * In case the Event found by the `where` argument doesn't exist, create a new Event with this data.
     */
    create: XOR<EventCreateInput, EventUncheckedCreateInput>
    /**
     * In case the Event was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EventUpdateInput, EventUncheckedUpdateInput>
  }

  /**
   * Event delete
   */
  export type EventDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter which Event to delete.
     */
    where: EventWhereUniqueInput
  }

  /**
   * Event deleteMany
   */
  export type EventDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Events to delete
     */
    where?: EventWhereInput
    /**
     * Limit how many Events to delete.
     */
    limit?: number
  }

  /**
   * Event.destinations
   */
  export type Event$destinationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Destination
     */
    select?: DestinationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Destination
     */
    omit?: DestinationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DestinationInclude<ExtArgs> | null
    where?: DestinationWhereInput
    orderBy?: DestinationOrderByWithRelationInput | DestinationOrderByWithRelationInput[]
    cursor?: DestinationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DestinationScalarFieldEnum | DestinationScalarFieldEnum[]
  }

  /**
   * Event.registrants
   */
  export type Event$registrantsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registrant
     */
    select?: RegistrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registrant
     */
    omit?: RegistrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistrantInclude<ExtArgs> | null
    where?: RegistrantWhereInput
    orderBy?: RegistrantOrderByWithRelationInput | RegistrantOrderByWithRelationInput[]
    cursor?: RegistrantWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RegistrantScalarFieldEnum | RegistrantScalarFieldEnum[]
  }

  /**
   * Event without action
   */
  export type EventDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
  }


  /**
   * Model Destination
   */

  export type AggregateDestination = {
    _count: DestinationCountAggregateOutputType | null
    _avg: DestinationAvgAggregateOutputType | null
    _sum: DestinationSumAggregateOutputType | null
    _min: DestinationMinAggregateOutputType | null
    _max: DestinationMaxAggregateOutputType | null
  }

  export type DestinationAvgAggregateOutputType = {
    id: number | null
    quota: number | null
    eventId: number | null
  }

  export type DestinationSumAggregateOutputType = {
    id: number | null
    quota: number | null
    eventId: number | null
  }

  export type DestinationMinAggregateOutputType = {
    id: number | null
    name: string | null
    quota: number | null
    isOpen: boolean | null
    eventId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DestinationMaxAggregateOutputType = {
    id: number | null
    name: string | null
    quota: number | null
    isOpen: boolean | null
    eventId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DestinationCountAggregateOutputType = {
    id: number
    name: number
    quota: number
    isOpen: number
    eventId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type DestinationAvgAggregateInputType = {
    id?: true
    quota?: true
    eventId?: true
  }

  export type DestinationSumAggregateInputType = {
    id?: true
    quota?: true
    eventId?: true
  }

  export type DestinationMinAggregateInputType = {
    id?: true
    name?: true
    quota?: true
    isOpen?: true
    eventId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DestinationMaxAggregateInputType = {
    id?: true
    name?: true
    quota?: true
    isOpen?: true
    eventId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DestinationCountAggregateInputType = {
    id?: true
    name?: true
    quota?: true
    isOpen?: true
    eventId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type DestinationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Destination to aggregate.
     */
    where?: DestinationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Destinations to fetch.
     */
    orderBy?: DestinationOrderByWithRelationInput | DestinationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DestinationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Destinations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Destinations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Destinations
    **/
    _count?: true | DestinationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DestinationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DestinationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DestinationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DestinationMaxAggregateInputType
  }

  export type GetDestinationAggregateType<T extends DestinationAggregateArgs> = {
        [P in keyof T & keyof AggregateDestination]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDestination[P]>
      : GetScalarType<T[P], AggregateDestination[P]>
  }




  export type DestinationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DestinationWhereInput
    orderBy?: DestinationOrderByWithAggregationInput | DestinationOrderByWithAggregationInput[]
    by: DestinationScalarFieldEnum[] | DestinationScalarFieldEnum
    having?: DestinationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DestinationCountAggregateInputType | true
    _avg?: DestinationAvgAggregateInputType
    _sum?: DestinationSumAggregateInputType
    _min?: DestinationMinAggregateInputType
    _max?: DestinationMaxAggregateInputType
  }

  export type DestinationGroupByOutputType = {
    id: number
    name: string
    quota: number
    isOpen: boolean
    eventId: number
    createdAt: Date
    updatedAt: Date
    _count: DestinationCountAggregateOutputType | null
    _avg: DestinationAvgAggregateOutputType | null
    _sum: DestinationSumAggregateOutputType | null
    _min: DestinationMinAggregateOutputType | null
    _max: DestinationMaxAggregateOutputType | null
  }

  type GetDestinationGroupByPayload<T extends DestinationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DestinationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DestinationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DestinationGroupByOutputType[P]>
            : GetScalarType<T[P], DestinationGroupByOutputType[P]>
        }
      >
    >


  export type DestinationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    quota?: boolean
    isOpen?: boolean
    eventId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    armadas?: boolean | Destination$armadasArgs<ExtArgs>
    buses?: boolean | Destination$busesArgs<ExtArgs>
    event?: boolean | EventDefaultArgs<ExtArgs>
    _count?: boolean | DestinationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["destination"]>

  export type DestinationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    quota?: boolean
    isOpen?: boolean
    eventId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    event?: boolean | EventDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["destination"]>

  export type DestinationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    quota?: boolean
    isOpen?: boolean
    eventId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    event?: boolean | EventDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["destination"]>

  export type DestinationSelectScalar = {
    id?: boolean
    name?: boolean
    quota?: boolean
    isOpen?: boolean
    eventId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type DestinationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "quota" | "isOpen" | "eventId" | "createdAt" | "updatedAt", ExtArgs["result"]["destination"]>
  export type DestinationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    armadas?: boolean | Destination$armadasArgs<ExtArgs>
    buses?: boolean | Destination$busesArgs<ExtArgs>
    event?: boolean | EventDefaultArgs<ExtArgs>
    _count?: boolean | DestinationCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DestinationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    event?: boolean | EventDefaultArgs<ExtArgs>
  }
  export type DestinationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    event?: boolean | EventDefaultArgs<ExtArgs>
  }

  export type $DestinationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Destination"
    objects: {
      armadas: Prisma.$ArmadaPayload<ExtArgs>[]
      buses: Prisma.$BusPayload<ExtArgs>[]
      event: Prisma.$EventPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      quota: number
      isOpen: boolean
      eventId: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["destination"]>
    composites: {}
  }

  type DestinationGetPayload<S extends boolean | null | undefined | DestinationDefaultArgs> = $Result.GetResult<Prisma.$DestinationPayload, S>

  type DestinationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DestinationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DestinationCountAggregateInputType | true
    }

  export interface DestinationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Destination'], meta: { name: 'Destination' } }
    /**
     * Find zero or one Destination that matches the filter.
     * @param {DestinationFindUniqueArgs} args - Arguments to find a Destination
     * @example
     * // Get one Destination
     * const destination = await prisma.destination.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DestinationFindUniqueArgs>(args: SelectSubset<T, DestinationFindUniqueArgs<ExtArgs>>): Prisma__DestinationClient<$Result.GetResult<Prisma.$DestinationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Destination that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DestinationFindUniqueOrThrowArgs} args - Arguments to find a Destination
     * @example
     * // Get one Destination
     * const destination = await prisma.destination.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DestinationFindUniqueOrThrowArgs>(args: SelectSubset<T, DestinationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DestinationClient<$Result.GetResult<Prisma.$DestinationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Destination that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DestinationFindFirstArgs} args - Arguments to find a Destination
     * @example
     * // Get one Destination
     * const destination = await prisma.destination.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DestinationFindFirstArgs>(args?: SelectSubset<T, DestinationFindFirstArgs<ExtArgs>>): Prisma__DestinationClient<$Result.GetResult<Prisma.$DestinationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Destination that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DestinationFindFirstOrThrowArgs} args - Arguments to find a Destination
     * @example
     * // Get one Destination
     * const destination = await prisma.destination.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DestinationFindFirstOrThrowArgs>(args?: SelectSubset<T, DestinationFindFirstOrThrowArgs<ExtArgs>>): Prisma__DestinationClient<$Result.GetResult<Prisma.$DestinationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Destinations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DestinationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Destinations
     * const destinations = await prisma.destination.findMany()
     * 
     * // Get first 10 Destinations
     * const destinations = await prisma.destination.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const destinationWithIdOnly = await prisma.destination.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DestinationFindManyArgs>(args?: SelectSubset<T, DestinationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DestinationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Destination.
     * @param {DestinationCreateArgs} args - Arguments to create a Destination.
     * @example
     * // Create one Destination
     * const Destination = await prisma.destination.create({
     *   data: {
     *     // ... data to create a Destination
     *   }
     * })
     * 
     */
    create<T extends DestinationCreateArgs>(args: SelectSubset<T, DestinationCreateArgs<ExtArgs>>): Prisma__DestinationClient<$Result.GetResult<Prisma.$DestinationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Destinations.
     * @param {DestinationCreateManyArgs} args - Arguments to create many Destinations.
     * @example
     * // Create many Destinations
     * const destination = await prisma.destination.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DestinationCreateManyArgs>(args?: SelectSubset<T, DestinationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Destinations and returns the data saved in the database.
     * @param {DestinationCreateManyAndReturnArgs} args - Arguments to create many Destinations.
     * @example
     * // Create many Destinations
     * const destination = await prisma.destination.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Destinations and only return the `id`
     * const destinationWithIdOnly = await prisma.destination.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DestinationCreateManyAndReturnArgs>(args?: SelectSubset<T, DestinationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DestinationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Destination.
     * @param {DestinationDeleteArgs} args - Arguments to delete one Destination.
     * @example
     * // Delete one Destination
     * const Destination = await prisma.destination.delete({
     *   where: {
     *     // ... filter to delete one Destination
     *   }
     * })
     * 
     */
    delete<T extends DestinationDeleteArgs>(args: SelectSubset<T, DestinationDeleteArgs<ExtArgs>>): Prisma__DestinationClient<$Result.GetResult<Prisma.$DestinationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Destination.
     * @param {DestinationUpdateArgs} args - Arguments to update one Destination.
     * @example
     * // Update one Destination
     * const destination = await prisma.destination.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DestinationUpdateArgs>(args: SelectSubset<T, DestinationUpdateArgs<ExtArgs>>): Prisma__DestinationClient<$Result.GetResult<Prisma.$DestinationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Destinations.
     * @param {DestinationDeleteManyArgs} args - Arguments to filter Destinations to delete.
     * @example
     * // Delete a few Destinations
     * const { count } = await prisma.destination.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DestinationDeleteManyArgs>(args?: SelectSubset<T, DestinationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Destinations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DestinationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Destinations
     * const destination = await prisma.destination.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DestinationUpdateManyArgs>(args: SelectSubset<T, DestinationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Destinations and returns the data updated in the database.
     * @param {DestinationUpdateManyAndReturnArgs} args - Arguments to update many Destinations.
     * @example
     * // Update many Destinations
     * const destination = await prisma.destination.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Destinations and only return the `id`
     * const destinationWithIdOnly = await prisma.destination.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DestinationUpdateManyAndReturnArgs>(args: SelectSubset<T, DestinationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DestinationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Destination.
     * @param {DestinationUpsertArgs} args - Arguments to update or create a Destination.
     * @example
     * // Update or create a Destination
     * const destination = await prisma.destination.upsert({
     *   create: {
     *     // ... data to create a Destination
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Destination we want to update
     *   }
     * })
     */
    upsert<T extends DestinationUpsertArgs>(args: SelectSubset<T, DestinationUpsertArgs<ExtArgs>>): Prisma__DestinationClient<$Result.GetResult<Prisma.$DestinationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Destinations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DestinationCountArgs} args - Arguments to filter Destinations to count.
     * @example
     * // Count the number of Destinations
     * const count = await prisma.destination.count({
     *   where: {
     *     // ... the filter for the Destinations we want to count
     *   }
     * })
    **/
    count<T extends DestinationCountArgs>(
      args?: Subset<T, DestinationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DestinationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Destination.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DestinationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DestinationAggregateArgs>(args: Subset<T, DestinationAggregateArgs>): Prisma.PrismaPromise<GetDestinationAggregateType<T>>

    /**
     * Group by Destination.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DestinationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DestinationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DestinationGroupByArgs['orderBy'] }
        : { orderBy?: DestinationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DestinationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDestinationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Destination model
   */
  readonly fields: DestinationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Destination.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DestinationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    armadas<T extends Destination$armadasArgs<ExtArgs> = {}>(args?: Subset<T, Destination$armadasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArmadaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    buses<T extends Destination$busesArgs<ExtArgs> = {}>(args?: Subset<T, Destination$busesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BusPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    event<T extends EventDefaultArgs<ExtArgs> = {}>(args?: Subset<T, EventDefaultArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Destination model
   */
  interface DestinationFieldRefs {
    readonly id: FieldRef<"Destination", 'Int'>
    readonly name: FieldRef<"Destination", 'String'>
    readonly quota: FieldRef<"Destination", 'Int'>
    readonly isOpen: FieldRef<"Destination", 'Boolean'>
    readonly eventId: FieldRef<"Destination", 'Int'>
    readonly createdAt: FieldRef<"Destination", 'DateTime'>
    readonly updatedAt: FieldRef<"Destination", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Destination findUnique
   */
  export type DestinationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Destination
     */
    select?: DestinationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Destination
     */
    omit?: DestinationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DestinationInclude<ExtArgs> | null
    /**
     * Filter, which Destination to fetch.
     */
    where: DestinationWhereUniqueInput
  }

  /**
   * Destination findUniqueOrThrow
   */
  export type DestinationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Destination
     */
    select?: DestinationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Destination
     */
    omit?: DestinationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DestinationInclude<ExtArgs> | null
    /**
     * Filter, which Destination to fetch.
     */
    where: DestinationWhereUniqueInput
  }

  /**
   * Destination findFirst
   */
  export type DestinationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Destination
     */
    select?: DestinationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Destination
     */
    omit?: DestinationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DestinationInclude<ExtArgs> | null
    /**
     * Filter, which Destination to fetch.
     */
    where?: DestinationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Destinations to fetch.
     */
    orderBy?: DestinationOrderByWithRelationInput | DestinationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Destinations.
     */
    cursor?: DestinationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Destinations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Destinations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Destinations.
     */
    distinct?: DestinationScalarFieldEnum | DestinationScalarFieldEnum[]
  }

  /**
   * Destination findFirstOrThrow
   */
  export type DestinationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Destination
     */
    select?: DestinationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Destination
     */
    omit?: DestinationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DestinationInclude<ExtArgs> | null
    /**
     * Filter, which Destination to fetch.
     */
    where?: DestinationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Destinations to fetch.
     */
    orderBy?: DestinationOrderByWithRelationInput | DestinationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Destinations.
     */
    cursor?: DestinationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Destinations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Destinations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Destinations.
     */
    distinct?: DestinationScalarFieldEnum | DestinationScalarFieldEnum[]
  }

  /**
   * Destination findMany
   */
  export type DestinationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Destination
     */
    select?: DestinationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Destination
     */
    omit?: DestinationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DestinationInclude<ExtArgs> | null
    /**
     * Filter, which Destinations to fetch.
     */
    where?: DestinationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Destinations to fetch.
     */
    orderBy?: DestinationOrderByWithRelationInput | DestinationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Destinations.
     */
    cursor?: DestinationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Destinations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Destinations.
     */
    skip?: number
    distinct?: DestinationScalarFieldEnum | DestinationScalarFieldEnum[]
  }

  /**
   * Destination create
   */
  export type DestinationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Destination
     */
    select?: DestinationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Destination
     */
    omit?: DestinationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DestinationInclude<ExtArgs> | null
    /**
     * The data needed to create a Destination.
     */
    data: XOR<DestinationCreateInput, DestinationUncheckedCreateInput>
  }

  /**
   * Destination createMany
   */
  export type DestinationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Destinations.
     */
    data: DestinationCreateManyInput | DestinationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Destination createManyAndReturn
   */
  export type DestinationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Destination
     */
    select?: DestinationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Destination
     */
    omit?: DestinationOmit<ExtArgs> | null
    /**
     * The data used to create many Destinations.
     */
    data: DestinationCreateManyInput | DestinationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DestinationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Destination update
   */
  export type DestinationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Destination
     */
    select?: DestinationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Destination
     */
    omit?: DestinationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DestinationInclude<ExtArgs> | null
    /**
     * The data needed to update a Destination.
     */
    data: XOR<DestinationUpdateInput, DestinationUncheckedUpdateInput>
    /**
     * Choose, which Destination to update.
     */
    where: DestinationWhereUniqueInput
  }

  /**
   * Destination updateMany
   */
  export type DestinationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Destinations.
     */
    data: XOR<DestinationUpdateManyMutationInput, DestinationUncheckedUpdateManyInput>
    /**
     * Filter which Destinations to update
     */
    where?: DestinationWhereInput
    /**
     * Limit how many Destinations to update.
     */
    limit?: number
  }

  /**
   * Destination updateManyAndReturn
   */
  export type DestinationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Destination
     */
    select?: DestinationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Destination
     */
    omit?: DestinationOmit<ExtArgs> | null
    /**
     * The data used to update Destinations.
     */
    data: XOR<DestinationUpdateManyMutationInput, DestinationUncheckedUpdateManyInput>
    /**
     * Filter which Destinations to update
     */
    where?: DestinationWhereInput
    /**
     * Limit how many Destinations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DestinationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Destination upsert
   */
  export type DestinationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Destination
     */
    select?: DestinationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Destination
     */
    omit?: DestinationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DestinationInclude<ExtArgs> | null
    /**
     * The filter to search for the Destination to update in case it exists.
     */
    where: DestinationWhereUniqueInput
    /**
     * In case the Destination found by the `where` argument doesn't exist, create a new Destination with this data.
     */
    create: XOR<DestinationCreateInput, DestinationUncheckedCreateInput>
    /**
     * In case the Destination was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DestinationUpdateInput, DestinationUncheckedUpdateInput>
  }

  /**
   * Destination delete
   */
  export type DestinationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Destination
     */
    select?: DestinationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Destination
     */
    omit?: DestinationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DestinationInclude<ExtArgs> | null
    /**
     * Filter which Destination to delete.
     */
    where: DestinationWhereUniqueInput
  }

  /**
   * Destination deleteMany
   */
  export type DestinationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Destinations to delete
     */
    where?: DestinationWhereInput
    /**
     * Limit how many Destinations to delete.
     */
    limit?: number
  }

  /**
   * Destination.armadas
   */
  export type Destination$armadasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Armada
     */
    select?: ArmadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Armada
     */
    omit?: ArmadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArmadaInclude<ExtArgs> | null
    where?: ArmadaWhereInput
    orderBy?: ArmadaOrderByWithRelationInput | ArmadaOrderByWithRelationInput[]
    cursor?: ArmadaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArmadaScalarFieldEnum | ArmadaScalarFieldEnum[]
  }

  /**
   * Destination.buses
   */
  export type Destination$busesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bus
     */
    select?: BusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bus
     */
    omit?: BusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusInclude<ExtArgs> | null
    where?: BusWhereInput
    orderBy?: BusOrderByWithRelationInput | BusOrderByWithRelationInput[]
    cursor?: BusWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BusScalarFieldEnum | BusScalarFieldEnum[]
  }

  /**
   * Destination without action
   */
  export type DestinationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Destination
     */
    select?: DestinationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Destination
     */
    omit?: DestinationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DestinationInclude<ExtArgs> | null
  }


  /**
   * Model Armada
   */

  export type AggregateArmada = {
    _count: ArmadaCountAggregateOutputType | null
    _avg: ArmadaAvgAggregateOutputType | null
    _sum: ArmadaSumAggregateOutputType | null
    _min: ArmadaMinAggregateOutputType | null
    _max: ArmadaMaxAggregateOutputType | null
  }

  export type ArmadaAvgAggregateOutputType = {
    id: number | null
    destinationId: number | null
  }

  export type ArmadaSumAggregateOutputType = {
    id: number | null
    destinationId: number | null
  }

  export type ArmadaMinAggregateOutputType = {
    id: number | null
    name: string | null
    address: string | null
    phone: string | null
    terminal: string | null
    status: boolean | null
    destinationId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ArmadaMaxAggregateOutputType = {
    id: number | null
    name: string | null
    address: string | null
    phone: string | null
    terminal: string | null
    status: boolean | null
    destinationId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ArmadaCountAggregateOutputType = {
    id: number
    name: number
    address: number
    phone: number
    terminal: number
    status: number
    destinationId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ArmadaAvgAggregateInputType = {
    id?: true
    destinationId?: true
  }

  export type ArmadaSumAggregateInputType = {
    id?: true
    destinationId?: true
  }

  export type ArmadaMinAggregateInputType = {
    id?: true
    name?: true
    address?: true
    phone?: true
    terminal?: true
    status?: true
    destinationId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ArmadaMaxAggregateInputType = {
    id?: true
    name?: true
    address?: true
    phone?: true
    terminal?: true
    status?: true
    destinationId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ArmadaCountAggregateInputType = {
    id?: true
    name?: true
    address?: true
    phone?: true
    terminal?: true
    status?: true
    destinationId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ArmadaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Armada to aggregate.
     */
    where?: ArmadaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Armadas to fetch.
     */
    orderBy?: ArmadaOrderByWithRelationInput | ArmadaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ArmadaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Armadas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Armadas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Armadas
    **/
    _count?: true | ArmadaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ArmadaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ArmadaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ArmadaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ArmadaMaxAggregateInputType
  }

  export type GetArmadaAggregateType<T extends ArmadaAggregateArgs> = {
        [P in keyof T & keyof AggregateArmada]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateArmada[P]>
      : GetScalarType<T[P], AggregateArmada[P]>
  }




  export type ArmadaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArmadaWhereInput
    orderBy?: ArmadaOrderByWithAggregationInput | ArmadaOrderByWithAggregationInput[]
    by: ArmadaScalarFieldEnum[] | ArmadaScalarFieldEnum
    having?: ArmadaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ArmadaCountAggregateInputType | true
    _avg?: ArmadaAvgAggregateInputType
    _sum?: ArmadaSumAggregateInputType
    _min?: ArmadaMinAggregateInputType
    _max?: ArmadaMaxAggregateInputType
  }

  export type ArmadaGroupByOutputType = {
    id: number
    name: string
    address: string | null
    phone: string | null
    terminal: string | null
    status: boolean
    destinationId: number
    createdAt: Date
    updatedAt: Date
    _count: ArmadaCountAggregateOutputType | null
    _avg: ArmadaAvgAggregateOutputType | null
    _sum: ArmadaSumAggregateOutputType | null
    _min: ArmadaMinAggregateOutputType | null
    _max: ArmadaMaxAggregateOutputType | null
  }

  type GetArmadaGroupByPayload<T extends ArmadaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ArmadaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ArmadaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ArmadaGroupByOutputType[P]>
            : GetScalarType<T[P], ArmadaGroupByOutputType[P]>
        }
      >
    >


  export type ArmadaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    address?: boolean
    phone?: boolean
    terminal?: boolean
    status?: boolean
    destinationId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
    buses?: boolean | Armada$busesArgs<ExtArgs>
    _count?: boolean | ArmadaCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["armada"]>

  export type ArmadaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    address?: boolean
    phone?: boolean
    terminal?: boolean
    status?: boolean
    destinationId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["armada"]>

  export type ArmadaSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    address?: boolean
    phone?: boolean
    terminal?: boolean
    status?: boolean
    destinationId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["armada"]>

  export type ArmadaSelectScalar = {
    id?: boolean
    name?: boolean
    address?: boolean
    phone?: boolean
    terminal?: boolean
    status?: boolean
    destinationId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ArmadaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "address" | "phone" | "terminal" | "status" | "destinationId" | "createdAt" | "updatedAt", ExtArgs["result"]["armada"]>
  export type ArmadaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
    buses?: boolean | Armada$busesArgs<ExtArgs>
    _count?: boolean | ArmadaCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ArmadaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
  }
  export type ArmadaIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
  }

  export type $ArmadaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Armada"
    objects: {
      destination: Prisma.$DestinationPayload<ExtArgs>
      buses: Prisma.$BusPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      address: string | null
      phone: string | null
      terminal: string | null
      status: boolean
      destinationId: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["armada"]>
    composites: {}
  }

  type ArmadaGetPayload<S extends boolean | null | undefined | ArmadaDefaultArgs> = $Result.GetResult<Prisma.$ArmadaPayload, S>

  type ArmadaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ArmadaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ArmadaCountAggregateInputType | true
    }

  export interface ArmadaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Armada'], meta: { name: 'Armada' } }
    /**
     * Find zero or one Armada that matches the filter.
     * @param {ArmadaFindUniqueArgs} args - Arguments to find a Armada
     * @example
     * // Get one Armada
     * const armada = await prisma.armada.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ArmadaFindUniqueArgs>(args: SelectSubset<T, ArmadaFindUniqueArgs<ExtArgs>>): Prisma__ArmadaClient<$Result.GetResult<Prisma.$ArmadaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Armada that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ArmadaFindUniqueOrThrowArgs} args - Arguments to find a Armada
     * @example
     * // Get one Armada
     * const armada = await prisma.armada.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ArmadaFindUniqueOrThrowArgs>(args: SelectSubset<T, ArmadaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ArmadaClient<$Result.GetResult<Prisma.$ArmadaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Armada that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArmadaFindFirstArgs} args - Arguments to find a Armada
     * @example
     * // Get one Armada
     * const armada = await prisma.armada.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ArmadaFindFirstArgs>(args?: SelectSubset<T, ArmadaFindFirstArgs<ExtArgs>>): Prisma__ArmadaClient<$Result.GetResult<Prisma.$ArmadaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Armada that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArmadaFindFirstOrThrowArgs} args - Arguments to find a Armada
     * @example
     * // Get one Armada
     * const armada = await prisma.armada.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ArmadaFindFirstOrThrowArgs>(args?: SelectSubset<T, ArmadaFindFirstOrThrowArgs<ExtArgs>>): Prisma__ArmadaClient<$Result.GetResult<Prisma.$ArmadaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Armadas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArmadaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Armadas
     * const armadas = await prisma.armada.findMany()
     * 
     * // Get first 10 Armadas
     * const armadas = await prisma.armada.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const armadaWithIdOnly = await prisma.armada.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ArmadaFindManyArgs>(args?: SelectSubset<T, ArmadaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArmadaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Armada.
     * @param {ArmadaCreateArgs} args - Arguments to create a Armada.
     * @example
     * // Create one Armada
     * const Armada = await prisma.armada.create({
     *   data: {
     *     // ... data to create a Armada
     *   }
     * })
     * 
     */
    create<T extends ArmadaCreateArgs>(args: SelectSubset<T, ArmadaCreateArgs<ExtArgs>>): Prisma__ArmadaClient<$Result.GetResult<Prisma.$ArmadaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Armadas.
     * @param {ArmadaCreateManyArgs} args - Arguments to create many Armadas.
     * @example
     * // Create many Armadas
     * const armada = await prisma.armada.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ArmadaCreateManyArgs>(args?: SelectSubset<T, ArmadaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Armadas and returns the data saved in the database.
     * @param {ArmadaCreateManyAndReturnArgs} args - Arguments to create many Armadas.
     * @example
     * // Create many Armadas
     * const armada = await prisma.armada.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Armadas and only return the `id`
     * const armadaWithIdOnly = await prisma.armada.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ArmadaCreateManyAndReturnArgs>(args?: SelectSubset<T, ArmadaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArmadaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Armada.
     * @param {ArmadaDeleteArgs} args - Arguments to delete one Armada.
     * @example
     * // Delete one Armada
     * const Armada = await prisma.armada.delete({
     *   where: {
     *     // ... filter to delete one Armada
     *   }
     * })
     * 
     */
    delete<T extends ArmadaDeleteArgs>(args: SelectSubset<T, ArmadaDeleteArgs<ExtArgs>>): Prisma__ArmadaClient<$Result.GetResult<Prisma.$ArmadaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Armada.
     * @param {ArmadaUpdateArgs} args - Arguments to update one Armada.
     * @example
     * // Update one Armada
     * const armada = await prisma.armada.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ArmadaUpdateArgs>(args: SelectSubset<T, ArmadaUpdateArgs<ExtArgs>>): Prisma__ArmadaClient<$Result.GetResult<Prisma.$ArmadaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Armadas.
     * @param {ArmadaDeleteManyArgs} args - Arguments to filter Armadas to delete.
     * @example
     * // Delete a few Armadas
     * const { count } = await prisma.armada.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ArmadaDeleteManyArgs>(args?: SelectSubset<T, ArmadaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Armadas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArmadaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Armadas
     * const armada = await prisma.armada.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ArmadaUpdateManyArgs>(args: SelectSubset<T, ArmadaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Armadas and returns the data updated in the database.
     * @param {ArmadaUpdateManyAndReturnArgs} args - Arguments to update many Armadas.
     * @example
     * // Update many Armadas
     * const armada = await prisma.armada.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Armadas and only return the `id`
     * const armadaWithIdOnly = await prisma.armada.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ArmadaUpdateManyAndReturnArgs>(args: SelectSubset<T, ArmadaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArmadaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Armada.
     * @param {ArmadaUpsertArgs} args - Arguments to update or create a Armada.
     * @example
     * // Update or create a Armada
     * const armada = await prisma.armada.upsert({
     *   create: {
     *     // ... data to create a Armada
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Armada we want to update
     *   }
     * })
     */
    upsert<T extends ArmadaUpsertArgs>(args: SelectSubset<T, ArmadaUpsertArgs<ExtArgs>>): Prisma__ArmadaClient<$Result.GetResult<Prisma.$ArmadaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Armadas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArmadaCountArgs} args - Arguments to filter Armadas to count.
     * @example
     * // Count the number of Armadas
     * const count = await prisma.armada.count({
     *   where: {
     *     // ... the filter for the Armadas we want to count
     *   }
     * })
    **/
    count<T extends ArmadaCountArgs>(
      args?: Subset<T, ArmadaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ArmadaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Armada.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArmadaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ArmadaAggregateArgs>(args: Subset<T, ArmadaAggregateArgs>): Prisma.PrismaPromise<GetArmadaAggregateType<T>>

    /**
     * Group by Armada.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArmadaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ArmadaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ArmadaGroupByArgs['orderBy'] }
        : { orderBy?: ArmadaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ArmadaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetArmadaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Armada model
   */
  readonly fields: ArmadaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Armada.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ArmadaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    destination<T extends DestinationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DestinationDefaultArgs<ExtArgs>>): Prisma__DestinationClient<$Result.GetResult<Prisma.$DestinationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    buses<T extends Armada$busesArgs<ExtArgs> = {}>(args?: Subset<T, Armada$busesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BusPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Armada model
   */
  interface ArmadaFieldRefs {
    readonly id: FieldRef<"Armada", 'Int'>
    readonly name: FieldRef<"Armada", 'String'>
    readonly address: FieldRef<"Armada", 'String'>
    readonly phone: FieldRef<"Armada", 'String'>
    readonly terminal: FieldRef<"Armada", 'String'>
    readonly status: FieldRef<"Armada", 'Boolean'>
    readonly destinationId: FieldRef<"Armada", 'Int'>
    readonly createdAt: FieldRef<"Armada", 'DateTime'>
    readonly updatedAt: FieldRef<"Armada", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Armada findUnique
   */
  export type ArmadaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Armada
     */
    select?: ArmadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Armada
     */
    omit?: ArmadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArmadaInclude<ExtArgs> | null
    /**
     * Filter, which Armada to fetch.
     */
    where: ArmadaWhereUniqueInput
  }

  /**
   * Armada findUniqueOrThrow
   */
  export type ArmadaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Armada
     */
    select?: ArmadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Armada
     */
    omit?: ArmadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArmadaInclude<ExtArgs> | null
    /**
     * Filter, which Armada to fetch.
     */
    where: ArmadaWhereUniqueInput
  }

  /**
   * Armada findFirst
   */
  export type ArmadaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Armada
     */
    select?: ArmadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Armada
     */
    omit?: ArmadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArmadaInclude<ExtArgs> | null
    /**
     * Filter, which Armada to fetch.
     */
    where?: ArmadaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Armadas to fetch.
     */
    orderBy?: ArmadaOrderByWithRelationInput | ArmadaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Armadas.
     */
    cursor?: ArmadaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Armadas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Armadas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Armadas.
     */
    distinct?: ArmadaScalarFieldEnum | ArmadaScalarFieldEnum[]
  }

  /**
   * Armada findFirstOrThrow
   */
  export type ArmadaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Armada
     */
    select?: ArmadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Armada
     */
    omit?: ArmadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArmadaInclude<ExtArgs> | null
    /**
     * Filter, which Armada to fetch.
     */
    where?: ArmadaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Armadas to fetch.
     */
    orderBy?: ArmadaOrderByWithRelationInput | ArmadaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Armadas.
     */
    cursor?: ArmadaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Armadas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Armadas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Armadas.
     */
    distinct?: ArmadaScalarFieldEnum | ArmadaScalarFieldEnum[]
  }

  /**
   * Armada findMany
   */
  export type ArmadaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Armada
     */
    select?: ArmadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Armada
     */
    omit?: ArmadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArmadaInclude<ExtArgs> | null
    /**
     * Filter, which Armadas to fetch.
     */
    where?: ArmadaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Armadas to fetch.
     */
    orderBy?: ArmadaOrderByWithRelationInput | ArmadaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Armadas.
     */
    cursor?: ArmadaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Armadas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Armadas.
     */
    skip?: number
    distinct?: ArmadaScalarFieldEnum | ArmadaScalarFieldEnum[]
  }

  /**
   * Armada create
   */
  export type ArmadaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Armada
     */
    select?: ArmadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Armada
     */
    omit?: ArmadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArmadaInclude<ExtArgs> | null
    /**
     * The data needed to create a Armada.
     */
    data: XOR<ArmadaCreateInput, ArmadaUncheckedCreateInput>
  }

  /**
   * Armada createMany
   */
  export type ArmadaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Armadas.
     */
    data: ArmadaCreateManyInput | ArmadaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Armada createManyAndReturn
   */
  export type ArmadaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Armada
     */
    select?: ArmadaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Armada
     */
    omit?: ArmadaOmit<ExtArgs> | null
    /**
     * The data used to create many Armadas.
     */
    data: ArmadaCreateManyInput | ArmadaCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArmadaIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Armada update
   */
  export type ArmadaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Armada
     */
    select?: ArmadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Armada
     */
    omit?: ArmadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArmadaInclude<ExtArgs> | null
    /**
     * The data needed to update a Armada.
     */
    data: XOR<ArmadaUpdateInput, ArmadaUncheckedUpdateInput>
    /**
     * Choose, which Armada to update.
     */
    where: ArmadaWhereUniqueInput
  }

  /**
   * Armada updateMany
   */
  export type ArmadaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Armadas.
     */
    data: XOR<ArmadaUpdateManyMutationInput, ArmadaUncheckedUpdateManyInput>
    /**
     * Filter which Armadas to update
     */
    where?: ArmadaWhereInput
    /**
     * Limit how many Armadas to update.
     */
    limit?: number
  }

  /**
   * Armada updateManyAndReturn
   */
  export type ArmadaUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Armada
     */
    select?: ArmadaSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Armada
     */
    omit?: ArmadaOmit<ExtArgs> | null
    /**
     * The data used to update Armadas.
     */
    data: XOR<ArmadaUpdateManyMutationInput, ArmadaUncheckedUpdateManyInput>
    /**
     * Filter which Armadas to update
     */
    where?: ArmadaWhereInput
    /**
     * Limit how many Armadas to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArmadaIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Armada upsert
   */
  export type ArmadaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Armada
     */
    select?: ArmadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Armada
     */
    omit?: ArmadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArmadaInclude<ExtArgs> | null
    /**
     * The filter to search for the Armada to update in case it exists.
     */
    where: ArmadaWhereUniqueInput
    /**
     * In case the Armada found by the `where` argument doesn't exist, create a new Armada with this data.
     */
    create: XOR<ArmadaCreateInput, ArmadaUncheckedCreateInput>
    /**
     * In case the Armada was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ArmadaUpdateInput, ArmadaUncheckedUpdateInput>
  }

  /**
   * Armada delete
   */
  export type ArmadaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Armada
     */
    select?: ArmadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Armada
     */
    omit?: ArmadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArmadaInclude<ExtArgs> | null
    /**
     * Filter which Armada to delete.
     */
    where: ArmadaWhereUniqueInput
  }

  /**
   * Armada deleteMany
   */
  export type ArmadaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Armadas to delete
     */
    where?: ArmadaWhereInput
    /**
     * Limit how many Armadas to delete.
     */
    limit?: number
  }

  /**
   * Armada.buses
   */
  export type Armada$busesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bus
     */
    select?: BusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bus
     */
    omit?: BusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusInclude<ExtArgs> | null
    where?: BusWhereInput
    orderBy?: BusOrderByWithRelationInput | BusOrderByWithRelationInput[]
    cursor?: BusWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BusScalarFieldEnum | BusScalarFieldEnum[]
  }

  /**
   * Armada without action
   */
  export type ArmadaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Armada
     */
    select?: ArmadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Armada
     */
    omit?: ArmadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArmadaInclude<ExtArgs> | null
  }


  /**
   * Model Bus
   */

  export type AggregateBus = {
    _count: BusCountAggregateOutputType | null
    _avg: BusAvgAggregateOutputType | null
    _sum: BusSumAggregateOutputType | null
    _min: BusMinAggregateOutputType | null
    _max: BusMaxAggregateOutputType | null
  }

  export type BusAvgAggregateOutputType = {
    id: number | null
    seats: number | null
    destinationId: number | null
    armadaId: number | null
  }

  export type BusSumAggregateOutputType = {
    id: number | null
    seats: number | null
    destinationId: number | null
    armadaId: number | null
  }

  export type BusMinAggregateOutputType = {
    id: number | null
    name: string | null
    nopol: string | null
    seats: number | null
    destinationId: number | null
    createdAt: Date | null
    updatedAt: Date | null
    armadaId: number | null
    status: string | null
  }

  export type BusMaxAggregateOutputType = {
    id: number | null
    name: string | null
    nopol: string | null
    seats: number | null
    destinationId: number | null
    createdAt: Date | null
    updatedAt: Date | null
    armadaId: number | null
    status: string | null
  }

  export type BusCountAggregateOutputType = {
    id: number
    name: number
    nopol: number
    seats: number
    destinationId: number
    createdAt: number
    updatedAt: number
    armadaId: number
    status: number
    _all: number
  }


  export type BusAvgAggregateInputType = {
    id?: true
    seats?: true
    destinationId?: true
    armadaId?: true
  }

  export type BusSumAggregateInputType = {
    id?: true
    seats?: true
    destinationId?: true
    armadaId?: true
  }

  export type BusMinAggregateInputType = {
    id?: true
    name?: true
    nopol?: true
    seats?: true
    destinationId?: true
    createdAt?: true
    updatedAt?: true
    armadaId?: true
    status?: true
  }

  export type BusMaxAggregateInputType = {
    id?: true
    name?: true
    nopol?: true
    seats?: true
    destinationId?: true
    createdAt?: true
    updatedAt?: true
    armadaId?: true
    status?: true
  }

  export type BusCountAggregateInputType = {
    id?: true
    name?: true
    nopol?: true
    seats?: true
    destinationId?: true
    createdAt?: true
    updatedAt?: true
    armadaId?: true
    status?: true
    _all?: true
  }

  export type BusAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Bus to aggregate.
     */
    where?: BusWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Buses to fetch.
     */
    orderBy?: BusOrderByWithRelationInput | BusOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BusWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Buses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Buses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Buses
    **/
    _count?: true | BusCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BusAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BusSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BusMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BusMaxAggregateInputType
  }

  export type GetBusAggregateType<T extends BusAggregateArgs> = {
        [P in keyof T & keyof AggregateBus]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBus[P]>
      : GetScalarType<T[P], AggregateBus[P]>
  }




  export type BusGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BusWhereInput
    orderBy?: BusOrderByWithAggregationInput | BusOrderByWithAggregationInput[]
    by: BusScalarFieldEnum[] | BusScalarFieldEnum
    having?: BusScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BusCountAggregateInputType | true
    _avg?: BusAvgAggregateInputType
    _sum?: BusSumAggregateInputType
    _min?: BusMinAggregateInputType
    _max?: BusMaxAggregateInputType
  }

  export type BusGroupByOutputType = {
    id: number
    name: string
    nopol: string
    seats: number
    destinationId: number
    createdAt: Date
    updatedAt: Date
    armadaId: number
    status: string
    _count: BusCountAggregateOutputType | null
    _avg: BusAvgAggregateOutputType | null
    _sum: BusSumAggregateOutputType | null
    _min: BusMinAggregateOutputType | null
    _max: BusMaxAggregateOutputType | null
  }

  type GetBusGroupByPayload<T extends BusGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BusGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BusGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BusGroupByOutputType[P]>
            : GetScalarType<T[P], BusGroupByOutputType[P]>
        }
      >
    >


  export type BusSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    nopol?: boolean
    seats?: boolean
    destinationId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    armadaId?: boolean
    status?: boolean
    armada?: boolean | ArmadaDefaultArgs<ExtArgs>
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
    registrants?: boolean | Bus$registrantsArgs<ExtArgs>
    _count?: boolean | BusCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bus"]>

  export type BusSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    nopol?: boolean
    seats?: boolean
    destinationId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    armadaId?: boolean
    status?: boolean
    armada?: boolean | ArmadaDefaultArgs<ExtArgs>
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bus"]>

  export type BusSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    nopol?: boolean
    seats?: boolean
    destinationId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    armadaId?: boolean
    status?: boolean
    armada?: boolean | ArmadaDefaultArgs<ExtArgs>
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bus"]>

  export type BusSelectScalar = {
    id?: boolean
    name?: boolean
    nopol?: boolean
    seats?: boolean
    destinationId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    armadaId?: boolean
    status?: boolean
  }

  export type BusOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "nopol" | "seats" | "destinationId" | "createdAt" | "updatedAt" | "armadaId" | "status", ExtArgs["result"]["bus"]>
  export type BusInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    armada?: boolean | ArmadaDefaultArgs<ExtArgs>
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
    registrants?: boolean | Bus$registrantsArgs<ExtArgs>
    _count?: boolean | BusCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type BusIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    armada?: boolean | ArmadaDefaultArgs<ExtArgs>
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
  }
  export type BusIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    armada?: boolean | ArmadaDefaultArgs<ExtArgs>
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
  }

  export type $BusPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Bus"
    objects: {
      armada: Prisma.$ArmadaPayload<ExtArgs>
      destination: Prisma.$DestinationPayload<ExtArgs>
      registrants: Prisma.$RegistrantPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      nopol: string
      seats: number
      destinationId: number
      createdAt: Date
      updatedAt: Date
      armadaId: number
      status: string
    }, ExtArgs["result"]["bus"]>
    composites: {}
  }

  type BusGetPayload<S extends boolean | null | undefined | BusDefaultArgs> = $Result.GetResult<Prisma.$BusPayload, S>

  type BusCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BusFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BusCountAggregateInputType | true
    }

  export interface BusDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Bus'], meta: { name: 'Bus' } }
    /**
     * Find zero or one Bus that matches the filter.
     * @param {BusFindUniqueArgs} args - Arguments to find a Bus
     * @example
     * // Get one Bus
     * const bus = await prisma.bus.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BusFindUniqueArgs>(args: SelectSubset<T, BusFindUniqueArgs<ExtArgs>>): Prisma__BusClient<$Result.GetResult<Prisma.$BusPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Bus that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BusFindUniqueOrThrowArgs} args - Arguments to find a Bus
     * @example
     * // Get one Bus
     * const bus = await prisma.bus.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BusFindUniqueOrThrowArgs>(args: SelectSubset<T, BusFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BusClient<$Result.GetResult<Prisma.$BusPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Bus that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BusFindFirstArgs} args - Arguments to find a Bus
     * @example
     * // Get one Bus
     * const bus = await prisma.bus.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BusFindFirstArgs>(args?: SelectSubset<T, BusFindFirstArgs<ExtArgs>>): Prisma__BusClient<$Result.GetResult<Prisma.$BusPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Bus that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BusFindFirstOrThrowArgs} args - Arguments to find a Bus
     * @example
     * // Get one Bus
     * const bus = await prisma.bus.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BusFindFirstOrThrowArgs>(args?: SelectSubset<T, BusFindFirstOrThrowArgs<ExtArgs>>): Prisma__BusClient<$Result.GetResult<Prisma.$BusPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Buses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BusFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Buses
     * const buses = await prisma.bus.findMany()
     * 
     * // Get first 10 Buses
     * const buses = await prisma.bus.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const busWithIdOnly = await prisma.bus.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BusFindManyArgs>(args?: SelectSubset<T, BusFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BusPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Bus.
     * @param {BusCreateArgs} args - Arguments to create a Bus.
     * @example
     * // Create one Bus
     * const Bus = await prisma.bus.create({
     *   data: {
     *     // ... data to create a Bus
     *   }
     * })
     * 
     */
    create<T extends BusCreateArgs>(args: SelectSubset<T, BusCreateArgs<ExtArgs>>): Prisma__BusClient<$Result.GetResult<Prisma.$BusPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Buses.
     * @param {BusCreateManyArgs} args - Arguments to create many Buses.
     * @example
     * // Create many Buses
     * const bus = await prisma.bus.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BusCreateManyArgs>(args?: SelectSubset<T, BusCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Buses and returns the data saved in the database.
     * @param {BusCreateManyAndReturnArgs} args - Arguments to create many Buses.
     * @example
     * // Create many Buses
     * const bus = await prisma.bus.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Buses and only return the `id`
     * const busWithIdOnly = await prisma.bus.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BusCreateManyAndReturnArgs>(args?: SelectSubset<T, BusCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BusPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Bus.
     * @param {BusDeleteArgs} args - Arguments to delete one Bus.
     * @example
     * // Delete one Bus
     * const Bus = await prisma.bus.delete({
     *   where: {
     *     // ... filter to delete one Bus
     *   }
     * })
     * 
     */
    delete<T extends BusDeleteArgs>(args: SelectSubset<T, BusDeleteArgs<ExtArgs>>): Prisma__BusClient<$Result.GetResult<Prisma.$BusPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Bus.
     * @param {BusUpdateArgs} args - Arguments to update one Bus.
     * @example
     * // Update one Bus
     * const bus = await prisma.bus.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BusUpdateArgs>(args: SelectSubset<T, BusUpdateArgs<ExtArgs>>): Prisma__BusClient<$Result.GetResult<Prisma.$BusPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Buses.
     * @param {BusDeleteManyArgs} args - Arguments to filter Buses to delete.
     * @example
     * // Delete a few Buses
     * const { count } = await prisma.bus.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BusDeleteManyArgs>(args?: SelectSubset<T, BusDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Buses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BusUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Buses
     * const bus = await prisma.bus.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BusUpdateManyArgs>(args: SelectSubset<T, BusUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Buses and returns the data updated in the database.
     * @param {BusUpdateManyAndReturnArgs} args - Arguments to update many Buses.
     * @example
     * // Update many Buses
     * const bus = await prisma.bus.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Buses and only return the `id`
     * const busWithIdOnly = await prisma.bus.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends BusUpdateManyAndReturnArgs>(args: SelectSubset<T, BusUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BusPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Bus.
     * @param {BusUpsertArgs} args - Arguments to update or create a Bus.
     * @example
     * // Update or create a Bus
     * const bus = await prisma.bus.upsert({
     *   create: {
     *     // ... data to create a Bus
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Bus we want to update
     *   }
     * })
     */
    upsert<T extends BusUpsertArgs>(args: SelectSubset<T, BusUpsertArgs<ExtArgs>>): Prisma__BusClient<$Result.GetResult<Prisma.$BusPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Buses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BusCountArgs} args - Arguments to filter Buses to count.
     * @example
     * // Count the number of Buses
     * const count = await prisma.bus.count({
     *   where: {
     *     // ... the filter for the Buses we want to count
     *   }
     * })
    **/
    count<T extends BusCountArgs>(
      args?: Subset<T, BusCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BusCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Bus.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BusAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BusAggregateArgs>(args: Subset<T, BusAggregateArgs>): Prisma.PrismaPromise<GetBusAggregateType<T>>

    /**
     * Group by Bus.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BusGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BusGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BusGroupByArgs['orderBy'] }
        : { orderBy?: BusGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BusGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBusGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Bus model
   */
  readonly fields: BusFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Bus.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BusClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    armada<T extends ArmadaDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ArmadaDefaultArgs<ExtArgs>>): Prisma__ArmadaClient<$Result.GetResult<Prisma.$ArmadaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    destination<T extends DestinationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DestinationDefaultArgs<ExtArgs>>): Prisma__DestinationClient<$Result.GetResult<Prisma.$DestinationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    registrants<T extends Bus$registrantsArgs<ExtArgs> = {}>(args?: Subset<T, Bus$registrantsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RegistrantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Bus model
   */
  interface BusFieldRefs {
    readonly id: FieldRef<"Bus", 'Int'>
    readonly name: FieldRef<"Bus", 'String'>
    readonly nopol: FieldRef<"Bus", 'String'>
    readonly seats: FieldRef<"Bus", 'Int'>
    readonly destinationId: FieldRef<"Bus", 'Int'>
    readonly createdAt: FieldRef<"Bus", 'DateTime'>
    readonly updatedAt: FieldRef<"Bus", 'DateTime'>
    readonly armadaId: FieldRef<"Bus", 'Int'>
    readonly status: FieldRef<"Bus", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Bus findUnique
   */
  export type BusFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bus
     */
    select?: BusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bus
     */
    omit?: BusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusInclude<ExtArgs> | null
    /**
     * Filter, which Bus to fetch.
     */
    where: BusWhereUniqueInput
  }

  /**
   * Bus findUniqueOrThrow
   */
  export type BusFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bus
     */
    select?: BusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bus
     */
    omit?: BusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusInclude<ExtArgs> | null
    /**
     * Filter, which Bus to fetch.
     */
    where: BusWhereUniqueInput
  }

  /**
   * Bus findFirst
   */
  export type BusFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bus
     */
    select?: BusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bus
     */
    omit?: BusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusInclude<ExtArgs> | null
    /**
     * Filter, which Bus to fetch.
     */
    where?: BusWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Buses to fetch.
     */
    orderBy?: BusOrderByWithRelationInput | BusOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Buses.
     */
    cursor?: BusWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Buses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Buses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Buses.
     */
    distinct?: BusScalarFieldEnum | BusScalarFieldEnum[]
  }

  /**
   * Bus findFirstOrThrow
   */
  export type BusFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bus
     */
    select?: BusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bus
     */
    omit?: BusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusInclude<ExtArgs> | null
    /**
     * Filter, which Bus to fetch.
     */
    where?: BusWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Buses to fetch.
     */
    orderBy?: BusOrderByWithRelationInput | BusOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Buses.
     */
    cursor?: BusWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Buses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Buses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Buses.
     */
    distinct?: BusScalarFieldEnum | BusScalarFieldEnum[]
  }

  /**
   * Bus findMany
   */
  export type BusFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bus
     */
    select?: BusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bus
     */
    omit?: BusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusInclude<ExtArgs> | null
    /**
     * Filter, which Buses to fetch.
     */
    where?: BusWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Buses to fetch.
     */
    orderBy?: BusOrderByWithRelationInput | BusOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Buses.
     */
    cursor?: BusWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Buses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Buses.
     */
    skip?: number
    distinct?: BusScalarFieldEnum | BusScalarFieldEnum[]
  }

  /**
   * Bus create
   */
  export type BusCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bus
     */
    select?: BusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bus
     */
    omit?: BusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusInclude<ExtArgs> | null
    /**
     * The data needed to create a Bus.
     */
    data: XOR<BusCreateInput, BusUncheckedCreateInput>
  }

  /**
   * Bus createMany
   */
  export type BusCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Buses.
     */
    data: BusCreateManyInput | BusCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Bus createManyAndReturn
   */
  export type BusCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bus
     */
    select?: BusSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Bus
     */
    omit?: BusOmit<ExtArgs> | null
    /**
     * The data used to create many Buses.
     */
    data: BusCreateManyInput | BusCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Bus update
   */
  export type BusUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bus
     */
    select?: BusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bus
     */
    omit?: BusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusInclude<ExtArgs> | null
    /**
     * The data needed to update a Bus.
     */
    data: XOR<BusUpdateInput, BusUncheckedUpdateInput>
    /**
     * Choose, which Bus to update.
     */
    where: BusWhereUniqueInput
  }

  /**
   * Bus updateMany
   */
  export type BusUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Buses.
     */
    data: XOR<BusUpdateManyMutationInput, BusUncheckedUpdateManyInput>
    /**
     * Filter which Buses to update
     */
    where?: BusWhereInput
    /**
     * Limit how many Buses to update.
     */
    limit?: number
  }

  /**
   * Bus updateManyAndReturn
   */
  export type BusUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bus
     */
    select?: BusSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Bus
     */
    omit?: BusOmit<ExtArgs> | null
    /**
     * The data used to update Buses.
     */
    data: XOR<BusUpdateManyMutationInput, BusUncheckedUpdateManyInput>
    /**
     * Filter which Buses to update
     */
    where?: BusWhereInput
    /**
     * Limit how many Buses to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Bus upsert
   */
  export type BusUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bus
     */
    select?: BusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bus
     */
    omit?: BusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusInclude<ExtArgs> | null
    /**
     * The filter to search for the Bus to update in case it exists.
     */
    where: BusWhereUniqueInput
    /**
     * In case the Bus found by the `where` argument doesn't exist, create a new Bus with this data.
     */
    create: XOR<BusCreateInput, BusUncheckedCreateInput>
    /**
     * In case the Bus was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BusUpdateInput, BusUncheckedUpdateInput>
  }

  /**
   * Bus delete
   */
  export type BusDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bus
     */
    select?: BusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bus
     */
    omit?: BusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusInclude<ExtArgs> | null
    /**
     * Filter which Bus to delete.
     */
    where: BusWhereUniqueInput
  }

  /**
   * Bus deleteMany
   */
  export type BusDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Buses to delete
     */
    where?: BusWhereInput
    /**
     * Limit how many Buses to delete.
     */
    limit?: number
  }

  /**
   * Bus.registrants
   */
  export type Bus$registrantsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registrant
     */
    select?: RegistrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registrant
     */
    omit?: RegistrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistrantInclude<ExtArgs> | null
    where?: RegistrantWhereInput
    orderBy?: RegistrantOrderByWithRelationInput | RegistrantOrderByWithRelationInput[]
    cursor?: RegistrantWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RegistrantScalarFieldEnum | RegistrantScalarFieldEnum[]
  }

  /**
   * Bus without action
   */
  export type BusDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bus
     */
    select?: BusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bus
     */
    omit?: BusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusInclude<ExtArgs> | null
  }


  /**
   * Model AppConfig
   */

  export type AggregateAppConfig = {
    _count: AppConfigCountAggregateOutputType | null
    _avg: AppConfigAvgAggregateOutputType | null
    _sum: AppConfigSumAggregateOutputType | null
    _min: AppConfigMinAggregateOutputType | null
    _max: AppConfigMaxAggregateOutputType | null
  }

  export type AppConfigAvgAggregateOutputType = {
    id: number | null
  }

  export type AppConfigSumAggregateOutputType = {
    id: number | null
  }

  export type AppConfigMinAggregateOutputType = {
    id: number | null
    key: string | null
    value: string | null
  }

  export type AppConfigMaxAggregateOutputType = {
    id: number | null
    key: string | null
    value: string | null
  }

  export type AppConfigCountAggregateOutputType = {
    id: number
    key: number
    value: number
    _all: number
  }


  export type AppConfigAvgAggregateInputType = {
    id?: true
  }

  export type AppConfigSumAggregateInputType = {
    id?: true
  }

  export type AppConfigMinAggregateInputType = {
    id?: true
    key?: true
    value?: true
  }

  export type AppConfigMaxAggregateInputType = {
    id?: true
    key?: true
    value?: true
  }

  export type AppConfigCountAggregateInputType = {
    id?: true
    key?: true
    value?: true
    _all?: true
  }

  export type AppConfigAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AppConfig to aggregate.
     */
    where?: AppConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AppConfigs to fetch.
     */
    orderBy?: AppConfigOrderByWithRelationInput | AppConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AppConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AppConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AppConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AppConfigs
    **/
    _count?: true | AppConfigCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AppConfigAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AppConfigSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AppConfigMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AppConfigMaxAggregateInputType
  }

  export type GetAppConfigAggregateType<T extends AppConfigAggregateArgs> = {
        [P in keyof T & keyof AggregateAppConfig]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAppConfig[P]>
      : GetScalarType<T[P], AggregateAppConfig[P]>
  }




  export type AppConfigGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AppConfigWhereInput
    orderBy?: AppConfigOrderByWithAggregationInput | AppConfigOrderByWithAggregationInput[]
    by: AppConfigScalarFieldEnum[] | AppConfigScalarFieldEnum
    having?: AppConfigScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AppConfigCountAggregateInputType | true
    _avg?: AppConfigAvgAggregateInputType
    _sum?: AppConfigSumAggregateInputType
    _min?: AppConfigMinAggregateInputType
    _max?: AppConfigMaxAggregateInputType
  }

  export type AppConfigGroupByOutputType = {
    id: number
    key: string
    value: string
    _count: AppConfigCountAggregateOutputType | null
    _avg: AppConfigAvgAggregateOutputType | null
    _sum: AppConfigSumAggregateOutputType | null
    _min: AppConfigMinAggregateOutputType | null
    _max: AppConfigMaxAggregateOutputType | null
  }

  type GetAppConfigGroupByPayload<T extends AppConfigGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AppConfigGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AppConfigGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AppConfigGroupByOutputType[P]>
            : GetScalarType<T[P], AppConfigGroupByOutputType[P]>
        }
      >
    >


  export type AppConfigSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    key?: boolean
    value?: boolean
  }, ExtArgs["result"]["appConfig"]>

  export type AppConfigSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    key?: boolean
    value?: boolean
  }, ExtArgs["result"]["appConfig"]>

  export type AppConfigSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    key?: boolean
    value?: boolean
  }, ExtArgs["result"]["appConfig"]>

  export type AppConfigSelectScalar = {
    id?: boolean
    key?: boolean
    value?: boolean
  }

  export type AppConfigOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "key" | "value", ExtArgs["result"]["appConfig"]>

  export type $AppConfigPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AppConfig"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      key: string
      value: string
    }, ExtArgs["result"]["appConfig"]>
    composites: {}
  }

  type AppConfigGetPayload<S extends boolean | null | undefined | AppConfigDefaultArgs> = $Result.GetResult<Prisma.$AppConfigPayload, S>

  type AppConfigCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AppConfigFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AppConfigCountAggregateInputType | true
    }

  export interface AppConfigDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AppConfig'], meta: { name: 'AppConfig' } }
    /**
     * Find zero or one AppConfig that matches the filter.
     * @param {AppConfigFindUniqueArgs} args - Arguments to find a AppConfig
     * @example
     * // Get one AppConfig
     * const appConfig = await prisma.appConfig.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AppConfigFindUniqueArgs>(args: SelectSubset<T, AppConfigFindUniqueArgs<ExtArgs>>): Prisma__AppConfigClient<$Result.GetResult<Prisma.$AppConfigPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AppConfig that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AppConfigFindUniqueOrThrowArgs} args - Arguments to find a AppConfig
     * @example
     * // Get one AppConfig
     * const appConfig = await prisma.appConfig.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AppConfigFindUniqueOrThrowArgs>(args: SelectSubset<T, AppConfigFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AppConfigClient<$Result.GetResult<Prisma.$AppConfigPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AppConfig that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AppConfigFindFirstArgs} args - Arguments to find a AppConfig
     * @example
     * // Get one AppConfig
     * const appConfig = await prisma.appConfig.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AppConfigFindFirstArgs>(args?: SelectSubset<T, AppConfigFindFirstArgs<ExtArgs>>): Prisma__AppConfigClient<$Result.GetResult<Prisma.$AppConfigPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AppConfig that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AppConfigFindFirstOrThrowArgs} args - Arguments to find a AppConfig
     * @example
     * // Get one AppConfig
     * const appConfig = await prisma.appConfig.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AppConfigFindFirstOrThrowArgs>(args?: SelectSubset<T, AppConfigFindFirstOrThrowArgs<ExtArgs>>): Prisma__AppConfigClient<$Result.GetResult<Prisma.$AppConfigPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AppConfigs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AppConfigFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AppConfigs
     * const appConfigs = await prisma.appConfig.findMany()
     * 
     * // Get first 10 AppConfigs
     * const appConfigs = await prisma.appConfig.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const appConfigWithIdOnly = await prisma.appConfig.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AppConfigFindManyArgs>(args?: SelectSubset<T, AppConfigFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AppConfigPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AppConfig.
     * @param {AppConfigCreateArgs} args - Arguments to create a AppConfig.
     * @example
     * // Create one AppConfig
     * const AppConfig = await prisma.appConfig.create({
     *   data: {
     *     // ... data to create a AppConfig
     *   }
     * })
     * 
     */
    create<T extends AppConfigCreateArgs>(args: SelectSubset<T, AppConfigCreateArgs<ExtArgs>>): Prisma__AppConfigClient<$Result.GetResult<Prisma.$AppConfigPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AppConfigs.
     * @param {AppConfigCreateManyArgs} args - Arguments to create many AppConfigs.
     * @example
     * // Create many AppConfigs
     * const appConfig = await prisma.appConfig.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AppConfigCreateManyArgs>(args?: SelectSubset<T, AppConfigCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AppConfigs and returns the data saved in the database.
     * @param {AppConfigCreateManyAndReturnArgs} args - Arguments to create many AppConfigs.
     * @example
     * // Create many AppConfigs
     * const appConfig = await prisma.appConfig.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AppConfigs and only return the `id`
     * const appConfigWithIdOnly = await prisma.appConfig.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AppConfigCreateManyAndReturnArgs>(args?: SelectSubset<T, AppConfigCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AppConfigPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AppConfig.
     * @param {AppConfigDeleteArgs} args - Arguments to delete one AppConfig.
     * @example
     * // Delete one AppConfig
     * const AppConfig = await prisma.appConfig.delete({
     *   where: {
     *     // ... filter to delete one AppConfig
     *   }
     * })
     * 
     */
    delete<T extends AppConfigDeleteArgs>(args: SelectSubset<T, AppConfigDeleteArgs<ExtArgs>>): Prisma__AppConfigClient<$Result.GetResult<Prisma.$AppConfigPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AppConfig.
     * @param {AppConfigUpdateArgs} args - Arguments to update one AppConfig.
     * @example
     * // Update one AppConfig
     * const appConfig = await prisma.appConfig.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AppConfigUpdateArgs>(args: SelectSubset<T, AppConfigUpdateArgs<ExtArgs>>): Prisma__AppConfigClient<$Result.GetResult<Prisma.$AppConfigPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AppConfigs.
     * @param {AppConfigDeleteManyArgs} args - Arguments to filter AppConfigs to delete.
     * @example
     * // Delete a few AppConfigs
     * const { count } = await prisma.appConfig.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AppConfigDeleteManyArgs>(args?: SelectSubset<T, AppConfigDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AppConfigs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AppConfigUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AppConfigs
     * const appConfig = await prisma.appConfig.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AppConfigUpdateManyArgs>(args: SelectSubset<T, AppConfigUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AppConfigs and returns the data updated in the database.
     * @param {AppConfigUpdateManyAndReturnArgs} args - Arguments to update many AppConfigs.
     * @example
     * // Update many AppConfigs
     * const appConfig = await prisma.appConfig.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AppConfigs and only return the `id`
     * const appConfigWithIdOnly = await prisma.appConfig.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AppConfigUpdateManyAndReturnArgs>(args: SelectSubset<T, AppConfigUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AppConfigPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AppConfig.
     * @param {AppConfigUpsertArgs} args - Arguments to update or create a AppConfig.
     * @example
     * // Update or create a AppConfig
     * const appConfig = await prisma.appConfig.upsert({
     *   create: {
     *     // ... data to create a AppConfig
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AppConfig we want to update
     *   }
     * })
     */
    upsert<T extends AppConfigUpsertArgs>(args: SelectSubset<T, AppConfigUpsertArgs<ExtArgs>>): Prisma__AppConfigClient<$Result.GetResult<Prisma.$AppConfigPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AppConfigs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AppConfigCountArgs} args - Arguments to filter AppConfigs to count.
     * @example
     * // Count the number of AppConfigs
     * const count = await prisma.appConfig.count({
     *   where: {
     *     // ... the filter for the AppConfigs we want to count
     *   }
     * })
    **/
    count<T extends AppConfigCountArgs>(
      args?: Subset<T, AppConfigCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AppConfigCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AppConfig.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AppConfigAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AppConfigAggregateArgs>(args: Subset<T, AppConfigAggregateArgs>): Prisma.PrismaPromise<GetAppConfigAggregateType<T>>

    /**
     * Group by AppConfig.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AppConfigGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AppConfigGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AppConfigGroupByArgs['orderBy'] }
        : { orderBy?: AppConfigGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AppConfigGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAppConfigGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AppConfig model
   */
  readonly fields: AppConfigFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AppConfig.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AppConfigClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AppConfig model
   */
  interface AppConfigFieldRefs {
    readonly id: FieldRef<"AppConfig", 'Int'>
    readonly key: FieldRef<"AppConfig", 'String'>
    readonly value: FieldRef<"AppConfig", 'String'>
  }
    

  // Custom InputTypes
  /**
   * AppConfig findUnique
   */
  export type AppConfigFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AppConfig
     */
    select?: AppConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AppConfig
     */
    omit?: AppConfigOmit<ExtArgs> | null
    /**
     * Filter, which AppConfig to fetch.
     */
    where: AppConfigWhereUniqueInput
  }

  /**
   * AppConfig findUniqueOrThrow
   */
  export type AppConfigFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AppConfig
     */
    select?: AppConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AppConfig
     */
    omit?: AppConfigOmit<ExtArgs> | null
    /**
     * Filter, which AppConfig to fetch.
     */
    where: AppConfigWhereUniqueInput
  }

  /**
   * AppConfig findFirst
   */
  export type AppConfigFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AppConfig
     */
    select?: AppConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AppConfig
     */
    omit?: AppConfigOmit<ExtArgs> | null
    /**
     * Filter, which AppConfig to fetch.
     */
    where?: AppConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AppConfigs to fetch.
     */
    orderBy?: AppConfigOrderByWithRelationInput | AppConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AppConfigs.
     */
    cursor?: AppConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AppConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AppConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AppConfigs.
     */
    distinct?: AppConfigScalarFieldEnum | AppConfigScalarFieldEnum[]
  }

  /**
   * AppConfig findFirstOrThrow
   */
  export type AppConfigFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AppConfig
     */
    select?: AppConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AppConfig
     */
    omit?: AppConfigOmit<ExtArgs> | null
    /**
     * Filter, which AppConfig to fetch.
     */
    where?: AppConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AppConfigs to fetch.
     */
    orderBy?: AppConfigOrderByWithRelationInput | AppConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AppConfigs.
     */
    cursor?: AppConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AppConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AppConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AppConfigs.
     */
    distinct?: AppConfigScalarFieldEnum | AppConfigScalarFieldEnum[]
  }

  /**
   * AppConfig findMany
   */
  export type AppConfigFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AppConfig
     */
    select?: AppConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AppConfig
     */
    omit?: AppConfigOmit<ExtArgs> | null
    /**
     * Filter, which AppConfigs to fetch.
     */
    where?: AppConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AppConfigs to fetch.
     */
    orderBy?: AppConfigOrderByWithRelationInput | AppConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AppConfigs.
     */
    cursor?: AppConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AppConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AppConfigs.
     */
    skip?: number
    distinct?: AppConfigScalarFieldEnum | AppConfigScalarFieldEnum[]
  }

  /**
   * AppConfig create
   */
  export type AppConfigCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AppConfig
     */
    select?: AppConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AppConfig
     */
    omit?: AppConfigOmit<ExtArgs> | null
    /**
     * The data needed to create a AppConfig.
     */
    data: XOR<AppConfigCreateInput, AppConfigUncheckedCreateInput>
  }

  /**
   * AppConfig createMany
   */
  export type AppConfigCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AppConfigs.
     */
    data: AppConfigCreateManyInput | AppConfigCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AppConfig createManyAndReturn
   */
  export type AppConfigCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AppConfig
     */
    select?: AppConfigSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AppConfig
     */
    omit?: AppConfigOmit<ExtArgs> | null
    /**
     * The data used to create many AppConfigs.
     */
    data: AppConfigCreateManyInput | AppConfigCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AppConfig update
   */
  export type AppConfigUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AppConfig
     */
    select?: AppConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AppConfig
     */
    omit?: AppConfigOmit<ExtArgs> | null
    /**
     * The data needed to update a AppConfig.
     */
    data: XOR<AppConfigUpdateInput, AppConfigUncheckedUpdateInput>
    /**
     * Choose, which AppConfig to update.
     */
    where: AppConfigWhereUniqueInput
  }

  /**
   * AppConfig updateMany
   */
  export type AppConfigUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AppConfigs.
     */
    data: XOR<AppConfigUpdateManyMutationInput, AppConfigUncheckedUpdateManyInput>
    /**
     * Filter which AppConfigs to update
     */
    where?: AppConfigWhereInput
    /**
     * Limit how many AppConfigs to update.
     */
    limit?: number
  }

  /**
   * AppConfig updateManyAndReturn
   */
  export type AppConfigUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AppConfig
     */
    select?: AppConfigSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AppConfig
     */
    omit?: AppConfigOmit<ExtArgs> | null
    /**
     * The data used to update AppConfigs.
     */
    data: XOR<AppConfigUpdateManyMutationInput, AppConfigUncheckedUpdateManyInput>
    /**
     * Filter which AppConfigs to update
     */
    where?: AppConfigWhereInput
    /**
     * Limit how many AppConfigs to update.
     */
    limit?: number
  }

  /**
   * AppConfig upsert
   */
  export type AppConfigUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AppConfig
     */
    select?: AppConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AppConfig
     */
    omit?: AppConfigOmit<ExtArgs> | null
    /**
     * The filter to search for the AppConfig to update in case it exists.
     */
    where: AppConfigWhereUniqueInput
    /**
     * In case the AppConfig found by the `where` argument doesn't exist, create a new AppConfig with this data.
     */
    create: XOR<AppConfigCreateInput, AppConfigUncheckedCreateInput>
    /**
     * In case the AppConfig was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AppConfigUpdateInput, AppConfigUncheckedUpdateInput>
  }

  /**
   * AppConfig delete
   */
  export type AppConfigDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AppConfig
     */
    select?: AppConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AppConfig
     */
    omit?: AppConfigOmit<ExtArgs> | null
    /**
     * Filter which AppConfig to delete.
     */
    where: AppConfigWhereUniqueInput
  }

  /**
   * AppConfig deleteMany
   */
  export type AppConfigDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AppConfigs to delete
     */
    where?: AppConfigWhereInput
    /**
     * Limit how many AppConfigs to delete.
     */
    limit?: number
  }

  /**
   * AppConfig without action
   */
  export type AppConfigDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AppConfig
     */
    select?: AppConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AppConfig
     */
    omit?: AppConfigOmit<ExtArgs> | null
  }


  /**
   * Model Registrant
   */

  export type AggregateRegistrant = {
    _count: RegistrantCountAggregateOutputType | null
    _avg: RegistrantAvgAggregateOutputType | null
    _sum: RegistrantSumAggregateOutputType | null
    _min: RegistrantMinAggregateOutputType | null
    _max: RegistrantMaxAggregateOutputType | null
  }

  export type RegistrantAvgAggregateOutputType = {
    eventId: number | null
    busId: number | null
  }

  export type RegistrantSumAggregateOutputType = {
    eventId: number | null
    busId: number | null
  }

  export type RegistrantMinAggregateOutputType = {
    id: string | null
    nik: string | null
    eventId: number | null
    nama: string | null
    phone: string | null
    email: string | null
    asal: string | null
    tujuan: string | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
    ktpUrl: string | null
    busId: number | null
    bookingCode: string | null
    alamat_saat_ini: string | null
    hubungan: string | null
    parentId: string | null
    tanggal_lahir: Date | null
    tempat_lahir: string | null
    seatNumber: string | null
    ticketCode: string | null
    jenisKelamin: string | null
    rejectionReason: string | null
  }

  export type RegistrantMaxAggregateOutputType = {
    id: string | null
    nik: string | null
    eventId: number | null
    nama: string | null
    phone: string | null
    email: string | null
    asal: string | null
    tujuan: string | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
    ktpUrl: string | null
    busId: number | null
    bookingCode: string | null
    alamat_saat_ini: string | null
    hubungan: string | null
    parentId: string | null
    tanggal_lahir: Date | null
    tempat_lahir: string | null
    seatNumber: string | null
    ticketCode: string | null
    jenisKelamin: string | null
    rejectionReason: string | null
  }

  export type RegistrantCountAggregateOutputType = {
    id: number
    nik: number
    eventId: number
    nama: number
    phone: number
    email: number
    asal: number
    tujuan: number
    status: number
    createdAt: number
    updatedAt: number
    ktpUrl: number
    busId: number
    bookingCode: number
    alamat_saat_ini: number
    hubungan: number
    parentId: number
    tanggal_lahir: number
    tempat_lahir: number
    seatNumber: number
    ticketCode: number
    jenisKelamin: number
    rejectionReason: number
    _all: number
  }


  export type RegistrantAvgAggregateInputType = {
    eventId?: true
    busId?: true
  }

  export type RegistrantSumAggregateInputType = {
    eventId?: true
    busId?: true
  }

  export type RegistrantMinAggregateInputType = {
    id?: true
    nik?: true
    eventId?: true
    nama?: true
    phone?: true
    email?: true
    asal?: true
    tujuan?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    ktpUrl?: true
    busId?: true
    bookingCode?: true
    alamat_saat_ini?: true
    hubungan?: true
    parentId?: true
    tanggal_lahir?: true
    tempat_lahir?: true
    seatNumber?: true
    ticketCode?: true
    jenisKelamin?: true
    rejectionReason?: true
  }

  export type RegistrantMaxAggregateInputType = {
    id?: true
    nik?: true
    eventId?: true
    nama?: true
    phone?: true
    email?: true
    asal?: true
    tujuan?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    ktpUrl?: true
    busId?: true
    bookingCode?: true
    alamat_saat_ini?: true
    hubungan?: true
    parentId?: true
    tanggal_lahir?: true
    tempat_lahir?: true
    seatNumber?: true
    ticketCode?: true
    jenisKelamin?: true
    rejectionReason?: true
  }

  export type RegistrantCountAggregateInputType = {
    id?: true
    nik?: true
    eventId?: true
    nama?: true
    phone?: true
    email?: true
    asal?: true
    tujuan?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    ktpUrl?: true
    busId?: true
    bookingCode?: true
    alamat_saat_ini?: true
    hubungan?: true
    parentId?: true
    tanggal_lahir?: true
    tempat_lahir?: true
    seatNumber?: true
    ticketCode?: true
    jenisKelamin?: true
    rejectionReason?: true
    _all?: true
  }

  export type RegistrantAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Registrant to aggregate.
     */
    where?: RegistrantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Registrants to fetch.
     */
    orderBy?: RegistrantOrderByWithRelationInput | RegistrantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RegistrantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Registrants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Registrants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Registrants
    **/
    _count?: true | RegistrantCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RegistrantAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RegistrantSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RegistrantMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RegistrantMaxAggregateInputType
  }

  export type GetRegistrantAggregateType<T extends RegistrantAggregateArgs> = {
        [P in keyof T & keyof AggregateRegistrant]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRegistrant[P]>
      : GetScalarType<T[P], AggregateRegistrant[P]>
  }




  export type RegistrantGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RegistrantWhereInput
    orderBy?: RegistrantOrderByWithAggregationInput | RegistrantOrderByWithAggregationInput[]
    by: RegistrantScalarFieldEnum[] | RegistrantScalarFieldEnum
    having?: RegistrantScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RegistrantCountAggregateInputType | true
    _avg?: RegistrantAvgAggregateInputType
    _sum?: RegistrantSumAggregateInputType
    _min?: RegistrantMinAggregateInputType
    _max?: RegistrantMaxAggregateInputType
  }

  export type RegistrantGroupByOutputType = {
    id: string
    nik: string
    eventId: number
    nama: string
    phone: string
    email: string | null
    asal: string | null
    tujuan: string
    status: string
    createdAt: Date
    updatedAt: Date
    ktpUrl: string | null
    busId: number | null
    bookingCode: string | null
    alamat_saat_ini: string | null
    hubungan: string | null
    parentId: string | null
    tanggal_lahir: Date | null
    tempat_lahir: string | null
    seatNumber: string | null
    ticketCode: string | null
    jenisKelamin: string | null
    rejectionReason: string | null
    _count: RegistrantCountAggregateOutputType | null
    _avg: RegistrantAvgAggregateOutputType | null
    _sum: RegistrantSumAggregateOutputType | null
    _min: RegistrantMinAggregateOutputType | null
    _max: RegistrantMaxAggregateOutputType | null
  }

  type GetRegistrantGroupByPayload<T extends RegistrantGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RegistrantGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RegistrantGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RegistrantGroupByOutputType[P]>
            : GetScalarType<T[P], RegistrantGroupByOutputType[P]>
        }
      >
    >


  export type RegistrantSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nik?: boolean
    eventId?: boolean
    nama?: boolean
    phone?: boolean
    email?: boolean
    asal?: boolean
    tujuan?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    ktpUrl?: boolean
    busId?: boolean
    bookingCode?: boolean
    alamat_saat_ini?: boolean
    hubungan?: boolean
    parentId?: boolean
    tanggal_lahir?: boolean
    tempat_lahir?: boolean
    seatNumber?: boolean
    ticketCode?: boolean
    jenisKelamin?: boolean
    rejectionReason?: boolean
    bus?: boolean | Registrant$busArgs<ExtArgs>
    event?: boolean | EventDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["registrant"]>

  export type RegistrantSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nik?: boolean
    eventId?: boolean
    nama?: boolean
    phone?: boolean
    email?: boolean
    asal?: boolean
    tujuan?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    ktpUrl?: boolean
    busId?: boolean
    bookingCode?: boolean
    alamat_saat_ini?: boolean
    hubungan?: boolean
    parentId?: boolean
    tanggal_lahir?: boolean
    tempat_lahir?: boolean
    seatNumber?: boolean
    ticketCode?: boolean
    jenisKelamin?: boolean
    rejectionReason?: boolean
    bus?: boolean | Registrant$busArgs<ExtArgs>
    event?: boolean | EventDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["registrant"]>

  export type RegistrantSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nik?: boolean
    eventId?: boolean
    nama?: boolean
    phone?: boolean
    email?: boolean
    asal?: boolean
    tujuan?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    ktpUrl?: boolean
    busId?: boolean
    bookingCode?: boolean
    alamat_saat_ini?: boolean
    hubungan?: boolean
    parentId?: boolean
    tanggal_lahir?: boolean
    tempat_lahir?: boolean
    seatNumber?: boolean
    ticketCode?: boolean
    jenisKelamin?: boolean
    rejectionReason?: boolean
    bus?: boolean | Registrant$busArgs<ExtArgs>
    event?: boolean | EventDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["registrant"]>

  export type RegistrantSelectScalar = {
    id?: boolean
    nik?: boolean
    eventId?: boolean
    nama?: boolean
    phone?: boolean
    email?: boolean
    asal?: boolean
    tujuan?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    ktpUrl?: boolean
    busId?: boolean
    bookingCode?: boolean
    alamat_saat_ini?: boolean
    hubungan?: boolean
    parentId?: boolean
    tanggal_lahir?: boolean
    tempat_lahir?: boolean
    seatNumber?: boolean
    ticketCode?: boolean
    jenisKelamin?: boolean
    rejectionReason?: boolean
  }

  export type RegistrantOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nik" | "eventId" | "nama" | "phone" | "email" | "asal" | "tujuan" | "status" | "createdAt" | "updatedAt" | "ktpUrl" | "busId" | "bookingCode" | "alamat_saat_ini" | "hubungan" | "parentId" | "tanggal_lahir" | "tempat_lahir" | "seatNumber" | "ticketCode" | "jenisKelamin" | "rejectionReason", ExtArgs["result"]["registrant"]>
  export type RegistrantInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    bus?: boolean | Registrant$busArgs<ExtArgs>
    event?: boolean | EventDefaultArgs<ExtArgs>
  }
  export type RegistrantIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    bus?: boolean | Registrant$busArgs<ExtArgs>
    event?: boolean | EventDefaultArgs<ExtArgs>
  }
  export type RegistrantIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    bus?: boolean | Registrant$busArgs<ExtArgs>
    event?: boolean | EventDefaultArgs<ExtArgs>
  }

  export type $RegistrantPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Registrant"
    objects: {
      bus: Prisma.$BusPayload<ExtArgs> | null
      event: Prisma.$EventPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nik: string
      eventId: number
      nama: string
      phone: string
      email: string | null
      asal: string | null
      tujuan: string
      status: string
      createdAt: Date
      updatedAt: Date
      ktpUrl: string | null
      busId: number | null
      bookingCode: string | null
      alamat_saat_ini: string | null
      hubungan: string | null
      parentId: string | null
      tanggal_lahir: Date | null
      tempat_lahir: string | null
      seatNumber: string | null
      ticketCode: string | null
      jenisKelamin: string | null
      rejectionReason: string | null
    }, ExtArgs["result"]["registrant"]>
    composites: {}
  }

  type RegistrantGetPayload<S extends boolean | null | undefined | RegistrantDefaultArgs> = $Result.GetResult<Prisma.$RegistrantPayload, S>

  type RegistrantCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RegistrantFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RegistrantCountAggregateInputType | true
    }

  export interface RegistrantDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Registrant'], meta: { name: 'Registrant' } }
    /**
     * Find zero or one Registrant that matches the filter.
     * @param {RegistrantFindUniqueArgs} args - Arguments to find a Registrant
     * @example
     * // Get one Registrant
     * const registrant = await prisma.registrant.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RegistrantFindUniqueArgs>(args: SelectSubset<T, RegistrantFindUniqueArgs<ExtArgs>>): Prisma__RegistrantClient<$Result.GetResult<Prisma.$RegistrantPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Registrant that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RegistrantFindUniqueOrThrowArgs} args - Arguments to find a Registrant
     * @example
     * // Get one Registrant
     * const registrant = await prisma.registrant.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RegistrantFindUniqueOrThrowArgs>(args: SelectSubset<T, RegistrantFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RegistrantClient<$Result.GetResult<Prisma.$RegistrantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Registrant that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegistrantFindFirstArgs} args - Arguments to find a Registrant
     * @example
     * // Get one Registrant
     * const registrant = await prisma.registrant.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RegistrantFindFirstArgs>(args?: SelectSubset<T, RegistrantFindFirstArgs<ExtArgs>>): Prisma__RegistrantClient<$Result.GetResult<Prisma.$RegistrantPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Registrant that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegistrantFindFirstOrThrowArgs} args - Arguments to find a Registrant
     * @example
     * // Get one Registrant
     * const registrant = await prisma.registrant.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RegistrantFindFirstOrThrowArgs>(args?: SelectSubset<T, RegistrantFindFirstOrThrowArgs<ExtArgs>>): Prisma__RegistrantClient<$Result.GetResult<Prisma.$RegistrantPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Registrants that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegistrantFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Registrants
     * const registrants = await prisma.registrant.findMany()
     * 
     * // Get first 10 Registrants
     * const registrants = await prisma.registrant.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const registrantWithIdOnly = await prisma.registrant.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RegistrantFindManyArgs>(args?: SelectSubset<T, RegistrantFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RegistrantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Registrant.
     * @param {RegistrantCreateArgs} args - Arguments to create a Registrant.
     * @example
     * // Create one Registrant
     * const Registrant = await prisma.registrant.create({
     *   data: {
     *     // ... data to create a Registrant
     *   }
     * })
     * 
     */
    create<T extends RegistrantCreateArgs>(args: SelectSubset<T, RegistrantCreateArgs<ExtArgs>>): Prisma__RegistrantClient<$Result.GetResult<Prisma.$RegistrantPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Registrants.
     * @param {RegistrantCreateManyArgs} args - Arguments to create many Registrants.
     * @example
     * // Create many Registrants
     * const registrant = await prisma.registrant.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RegistrantCreateManyArgs>(args?: SelectSubset<T, RegistrantCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Registrants and returns the data saved in the database.
     * @param {RegistrantCreateManyAndReturnArgs} args - Arguments to create many Registrants.
     * @example
     * // Create many Registrants
     * const registrant = await prisma.registrant.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Registrants and only return the `id`
     * const registrantWithIdOnly = await prisma.registrant.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RegistrantCreateManyAndReturnArgs>(args?: SelectSubset<T, RegistrantCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RegistrantPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Registrant.
     * @param {RegistrantDeleteArgs} args - Arguments to delete one Registrant.
     * @example
     * // Delete one Registrant
     * const Registrant = await prisma.registrant.delete({
     *   where: {
     *     // ... filter to delete one Registrant
     *   }
     * })
     * 
     */
    delete<T extends RegistrantDeleteArgs>(args: SelectSubset<T, RegistrantDeleteArgs<ExtArgs>>): Prisma__RegistrantClient<$Result.GetResult<Prisma.$RegistrantPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Registrant.
     * @param {RegistrantUpdateArgs} args - Arguments to update one Registrant.
     * @example
     * // Update one Registrant
     * const registrant = await prisma.registrant.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RegistrantUpdateArgs>(args: SelectSubset<T, RegistrantUpdateArgs<ExtArgs>>): Prisma__RegistrantClient<$Result.GetResult<Prisma.$RegistrantPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Registrants.
     * @param {RegistrantDeleteManyArgs} args - Arguments to filter Registrants to delete.
     * @example
     * // Delete a few Registrants
     * const { count } = await prisma.registrant.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RegistrantDeleteManyArgs>(args?: SelectSubset<T, RegistrantDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Registrants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegistrantUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Registrants
     * const registrant = await prisma.registrant.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RegistrantUpdateManyArgs>(args: SelectSubset<T, RegistrantUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Registrants and returns the data updated in the database.
     * @param {RegistrantUpdateManyAndReturnArgs} args - Arguments to update many Registrants.
     * @example
     * // Update many Registrants
     * const registrant = await prisma.registrant.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Registrants and only return the `id`
     * const registrantWithIdOnly = await prisma.registrant.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RegistrantUpdateManyAndReturnArgs>(args: SelectSubset<T, RegistrantUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RegistrantPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Registrant.
     * @param {RegistrantUpsertArgs} args - Arguments to update or create a Registrant.
     * @example
     * // Update or create a Registrant
     * const registrant = await prisma.registrant.upsert({
     *   create: {
     *     // ... data to create a Registrant
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Registrant we want to update
     *   }
     * })
     */
    upsert<T extends RegistrantUpsertArgs>(args: SelectSubset<T, RegistrantUpsertArgs<ExtArgs>>): Prisma__RegistrantClient<$Result.GetResult<Prisma.$RegistrantPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Registrants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegistrantCountArgs} args - Arguments to filter Registrants to count.
     * @example
     * // Count the number of Registrants
     * const count = await prisma.registrant.count({
     *   where: {
     *     // ... the filter for the Registrants we want to count
     *   }
     * })
    **/
    count<T extends RegistrantCountArgs>(
      args?: Subset<T, RegistrantCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RegistrantCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Registrant.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegistrantAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RegistrantAggregateArgs>(args: Subset<T, RegistrantAggregateArgs>): Prisma.PrismaPromise<GetRegistrantAggregateType<T>>

    /**
     * Group by Registrant.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegistrantGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RegistrantGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RegistrantGroupByArgs['orderBy'] }
        : { orderBy?: RegistrantGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RegistrantGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRegistrantGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Registrant model
   */
  readonly fields: RegistrantFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Registrant.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RegistrantClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    bus<T extends Registrant$busArgs<ExtArgs> = {}>(args?: Subset<T, Registrant$busArgs<ExtArgs>>): Prisma__BusClient<$Result.GetResult<Prisma.$BusPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    event<T extends EventDefaultArgs<ExtArgs> = {}>(args?: Subset<T, EventDefaultArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Registrant model
   */
  interface RegistrantFieldRefs {
    readonly id: FieldRef<"Registrant", 'String'>
    readonly nik: FieldRef<"Registrant", 'String'>
    readonly eventId: FieldRef<"Registrant", 'Int'>
    readonly nama: FieldRef<"Registrant", 'String'>
    readonly phone: FieldRef<"Registrant", 'String'>
    readonly email: FieldRef<"Registrant", 'String'>
    readonly asal: FieldRef<"Registrant", 'String'>
    readonly tujuan: FieldRef<"Registrant", 'String'>
    readonly status: FieldRef<"Registrant", 'String'>
    readonly createdAt: FieldRef<"Registrant", 'DateTime'>
    readonly updatedAt: FieldRef<"Registrant", 'DateTime'>
    readonly ktpUrl: FieldRef<"Registrant", 'String'>
    readonly busId: FieldRef<"Registrant", 'Int'>
    readonly bookingCode: FieldRef<"Registrant", 'String'>
    readonly alamat_saat_ini: FieldRef<"Registrant", 'String'>
    readonly hubungan: FieldRef<"Registrant", 'String'>
    readonly parentId: FieldRef<"Registrant", 'String'>
    readonly tanggal_lahir: FieldRef<"Registrant", 'DateTime'>
    readonly tempat_lahir: FieldRef<"Registrant", 'String'>
    readonly seatNumber: FieldRef<"Registrant", 'String'>
    readonly ticketCode: FieldRef<"Registrant", 'String'>
    readonly jenisKelamin: FieldRef<"Registrant", 'String'>
    readonly rejectionReason: FieldRef<"Registrant", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Registrant findUnique
   */
  export type RegistrantFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registrant
     */
    select?: RegistrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registrant
     */
    omit?: RegistrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistrantInclude<ExtArgs> | null
    /**
     * Filter, which Registrant to fetch.
     */
    where: RegistrantWhereUniqueInput
  }

  /**
   * Registrant findUniqueOrThrow
   */
  export type RegistrantFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registrant
     */
    select?: RegistrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registrant
     */
    omit?: RegistrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistrantInclude<ExtArgs> | null
    /**
     * Filter, which Registrant to fetch.
     */
    where: RegistrantWhereUniqueInput
  }

  /**
   * Registrant findFirst
   */
  export type RegistrantFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registrant
     */
    select?: RegistrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registrant
     */
    omit?: RegistrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistrantInclude<ExtArgs> | null
    /**
     * Filter, which Registrant to fetch.
     */
    where?: RegistrantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Registrants to fetch.
     */
    orderBy?: RegistrantOrderByWithRelationInput | RegistrantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Registrants.
     */
    cursor?: RegistrantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Registrants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Registrants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Registrants.
     */
    distinct?: RegistrantScalarFieldEnum | RegistrantScalarFieldEnum[]
  }

  /**
   * Registrant findFirstOrThrow
   */
  export type RegistrantFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registrant
     */
    select?: RegistrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registrant
     */
    omit?: RegistrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistrantInclude<ExtArgs> | null
    /**
     * Filter, which Registrant to fetch.
     */
    where?: RegistrantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Registrants to fetch.
     */
    orderBy?: RegistrantOrderByWithRelationInput | RegistrantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Registrants.
     */
    cursor?: RegistrantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Registrants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Registrants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Registrants.
     */
    distinct?: RegistrantScalarFieldEnum | RegistrantScalarFieldEnum[]
  }

  /**
   * Registrant findMany
   */
  export type RegistrantFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registrant
     */
    select?: RegistrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registrant
     */
    omit?: RegistrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistrantInclude<ExtArgs> | null
    /**
     * Filter, which Registrants to fetch.
     */
    where?: RegistrantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Registrants to fetch.
     */
    orderBy?: RegistrantOrderByWithRelationInput | RegistrantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Registrants.
     */
    cursor?: RegistrantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Registrants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Registrants.
     */
    skip?: number
    distinct?: RegistrantScalarFieldEnum | RegistrantScalarFieldEnum[]
  }

  /**
   * Registrant create
   */
  export type RegistrantCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registrant
     */
    select?: RegistrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registrant
     */
    omit?: RegistrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistrantInclude<ExtArgs> | null
    /**
     * The data needed to create a Registrant.
     */
    data: XOR<RegistrantCreateInput, RegistrantUncheckedCreateInput>
  }

  /**
   * Registrant createMany
   */
  export type RegistrantCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Registrants.
     */
    data: RegistrantCreateManyInput | RegistrantCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Registrant createManyAndReturn
   */
  export type RegistrantCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registrant
     */
    select?: RegistrantSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Registrant
     */
    omit?: RegistrantOmit<ExtArgs> | null
    /**
     * The data used to create many Registrants.
     */
    data: RegistrantCreateManyInput | RegistrantCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistrantIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Registrant update
   */
  export type RegistrantUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registrant
     */
    select?: RegistrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registrant
     */
    omit?: RegistrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistrantInclude<ExtArgs> | null
    /**
     * The data needed to update a Registrant.
     */
    data: XOR<RegistrantUpdateInput, RegistrantUncheckedUpdateInput>
    /**
     * Choose, which Registrant to update.
     */
    where: RegistrantWhereUniqueInput
  }

  /**
   * Registrant updateMany
   */
  export type RegistrantUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Registrants.
     */
    data: XOR<RegistrantUpdateManyMutationInput, RegistrantUncheckedUpdateManyInput>
    /**
     * Filter which Registrants to update
     */
    where?: RegistrantWhereInput
    /**
     * Limit how many Registrants to update.
     */
    limit?: number
  }

  /**
   * Registrant updateManyAndReturn
   */
  export type RegistrantUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registrant
     */
    select?: RegistrantSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Registrant
     */
    omit?: RegistrantOmit<ExtArgs> | null
    /**
     * The data used to update Registrants.
     */
    data: XOR<RegistrantUpdateManyMutationInput, RegistrantUncheckedUpdateManyInput>
    /**
     * Filter which Registrants to update
     */
    where?: RegistrantWhereInput
    /**
     * Limit how many Registrants to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistrantIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Registrant upsert
   */
  export type RegistrantUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registrant
     */
    select?: RegistrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registrant
     */
    omit?: RegistrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistrantInclude<ExtArgs> | null
    /**
     * The filter to search for the Registrant to update in case it exists.
     */
    where: RegistrantWhereUniqueInput
    /**
     * In case the Registrant found by the `where` argument doesn't exist, create a new Registrant with this data.
     */
    create: XOR<RegistrantCreateInput, RegistrantUncheckedCreateInput>
    /**
     * In case the Registrant was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RegistrantUpdateInput, RegistrantUncheckedUpdateInput>
  }

  /**
   * Registrant delete
   */
  export type RegistrantDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registrant
     */
    select?: RegistrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registrant
     */
    omit?: RegistrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistrantInclude<ExtArgs> | null
    /**
     * Filter which Registrant to delete.
     */
    where: RegistrantWhereUniqueInput
  }

  /**
   * Registrant deleteMany
   */
  export type RegistrantDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Registrants to delete
     */
    where?: RegistrantWhereInput
    /**
     * Limit how many Registrants to delete.
     */
    limit?: number
  }

  /**
   * Registrant.bus
   */
  export type Registrant$busArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bus
     */
    select?: BusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bus
     */
    omit?: BusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusInclude<ExtArgs> | null
    where?: BusWhereInput
  }

  /**
   * Registrant without action
   */
  export type RegistrantDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registrant
     */
    select?: RegistrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registrant
     */
    omit?: RegistrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistrantInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const EventScalarFieldEnum: {
    id: 'id',
    name: 'name',
    startDate: 'startDate',
    endDate: 'endDate',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    cancellationDeadline: 'cancellationDeadline',
    departureDate: 'departureDate'
  };

  export type EventScalarFieldEnum = (typeof EventScalarFieldEnum)[keyof typeof EventScalarFieldEnum]


  export const DestinationScalarFieldEnum: {
    id: 'id',
    name: 'name',
    quota: 'quota',
    isOpen: 'isOpen',
    eventId: 'eventId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type DestinationScalarFieldEnum = (typeof DestinationScalarFieldEnum)[keyof typeof DestinationScalarFieldEnum]


  export const ArmadaScalarFieldEnum: {
    id: 'id',
    name: 'name',
    address: 'address',
    phone: 'phone',
    terminal: 'terminal',
    status: 'status',
    destinationId: 'destinationId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ArmadaScalarFieldEnum = (typeof ArmadaScalarFieldEnum)[keyof typeof ArmadaScalarFieldEnum]


  export const BusScalarFieldEnum: {
    id: 'id',
    name: 'name',
    nopol: 'nopol',
    seats: 'seats',
    destinationId: 'destinationId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    armadaId: 'armadaId',
    status: 'status'
  };

  export type BusScalarFieldEnum = (typeof BusScalarFieldEnum)[keyof typeof BusScalarFieldEnum]


  export const AppConfigScalarFieldEnum: {
    id: 'id',
    key: 'key',
    value: 'value'
  };

  export type AppConfigScalarFieldEnum = (typeof AppConfigScalarFieldEnum)[keyof typeof AppConfigScalarFieldEnum]


  export const RegistrantScalarFieldEnum: {
    id: 'id',
    nik: 'nik',
    eventId: 'eventId',
    nama: 'nama',
    phone: 'phone',
    email: 'email',
    asal: 'asal',
    tujuan: 'tujuan',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    ktpUrl: 'ktpUrl',
    busId: 'busId',
    bookingCode: 'bookingCode',
    alamat_saat_ini: 'alamat_saat_ini',
    hubungan: 'hubungan',
    parentId: 'parentId',
    tanggal_lahir: 'tanggal_lahir',
    tempat_lahir: 'tempat_lahir',
    seatNumber: 'seatNumber',
    ticketCode: 'ticketCode',
    jenisKelamin: 'jenisKelamin',
    rejectionReason: 'rejectionReason'
  };

  export type RegistrantScalarFieldEnum = (typeof RegistrantScalarFieldEnum)[keyof typeof RegistrantScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type EventWhereInput = {
    AND?: EventWhereInput | EventWhereInput[]
    OR?: EventWhereInput[]
    NOT?: EventWhereInput | EventWhereInput[]
    id?: IntFilter<"Event"> | number
    name?: StringFilter<"Event"> | string
    startDate?: DateTimeFilter<"Event"> | Date | string
    endDate?: DateTimeFilter<"Event"> | Date | string
    isActive?: BoolFilter<"Event"> | boolean
    createdAt?: DateTimeFilter<"Event"> | Date | string
    updatedAt?: DateTimeFilter<"Event"> | Date | string
    cancellationDeadline?: DateTimeNullableFilter<"Event"> | Date | string | null
    departureDate?: DateTimeNullableFilter<"Event"> | Date | string | null
    destinations?: DestinationListRelationFilter
    registrants?: RegistrantListRelationFilter
  }

  export type EventOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    cancellationDeadline?: SortOrderInput | SortOrder
    departureDate?: SortOrderInput | SortOrder
    destinations?: DestinationOrderByRelationAggregateInput
    registrants?: RegistrantOrderByRelationAggregateInput
  }

  export type EventWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: EventWhereInput | EventWhereInput[]
    OR?: EventWhereInput[]
    NOT?: EventWhereInput | EventWhereInput[]
    name?: StringFilter<"Event"> | string
    startDate?: DateTimeFilter<"Event"> | Date | string
    endDate?: DateTimeFilter<"Event"> | Date | string
    isActive?: BoolFilter<"Event"> | boolean
    createdAt?: DateTimeFilter<"Event"> | Date | string
    updatedAt?: DateTimeFilter<"Event"> | Date | string
    cancellationDeadline?: DateTimeNullableFilter<"Event"> | Date | string | null
    departureDate?: DateTimeNullableFilter<"Event"> | Date | string | null
    destinations?: DestinationListRelationFilter
    registrants?: RegistrantListRelationFilter
  }, "id">

  export type EventOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    cancellationDeadline?: SortOrderInput | SortOrder
    departureDate?: SortOrderInput | SortOrder
    _count?: EventCountOrderByAggregateInput
    _avg?: EventAvgOrderByAggregateInput
    _max?: EventMaxOrderByAggregateInput
    _min?: EventMinOrderByAggregateInput
    _sum?: EventSumOrderByAggregateInput
  }

  export type EventScalarWhereWithAggregatesInput = {
    AND?: EventScalarWhereWithAggregatesInput | EventScalarWhereWithAggregatesInput[]
    OR?: EventScalarWhereWithAggregatesInput[]
    NOT?: EventScalarWhereWithAggregatesInput | EventScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Event"> | number
    name?: StringWithAggregatesFilter<"Event"> | string
    startDate?: DateTimeWithAggregatesFilter<"Event"> | Date | string
    endDate?: DateTimeWithAggregatesFilter<"Event"> | Date | string
    isActive?: BoolWithAggregatesFilter<"Event"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Event"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Event"> | Date | string
    cancellationDeadline?: DateTimeNullableWithAggregatesFilter<"Event"> | Date | string | null
    departureDate?: DateTimeNullableWithAggregatesFilter<"Event"> | Date | string | null
  }

  export type DestinationWhereInput = {
    AND?: DestinationWhereInput | DestinationWhereInput[]
    OR?: DestinationWhereInput[]
    NOT?: DestinationWhereInput | DestinationWhereInput[]
    id?: IntFilter<"Destination"> | number
    name?: StringFilter<"Destination"> | string
    quota?: IntFilter<"Destination"> | number
    isOpen?: BoolFilter<"Destination"> | boolean
    eventId?: IntFilter<"Destination"> | number
    createdAt?: DateTimeFilter<"Destination"> | Date | string
    updatedAt?: DateTimeFilter<"Destination"> | Date | string
    armadas?: ArmadaListRelationFilter
    buses?: BusListRelationFilter
    event?: XOR<EventScalarRelationFilter, EventWhereInput>
  }

  export type DestinationOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    quota?: SortOrder
    isOpen?: SortOrder
    eventId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    armadas?: ArmadaOrderByRelationAggregateInput
    buses?: BusOrderByRelationAggregateInput
    event?: EventOrderByWithRelationInput
  }

  export type DestinationWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: DestinationWhereInput | DestinationWhereInput[]
    OR?: DestinationWhereInput[]
    NOT?: DestinationWhereInput | DestinationWhereInput[]
    name?: StringFilter<"Destination"> | string
    quota?: IntFilter<"Destination"> | number
    isOpen?: BoolFilter<"Destination"> | boolean
    eventId?: IntFilter<"Destination"> | number
    createdAt?: DateTimeFilter<"Destination"> | Date | string
    updatedAt?: DateTimeFilter<"Destination"> | Date | string
    armadas?: ArmadaListRelationFilter
    buses?: BusListRelationFilter
    event?: XOR<EventScalarRelationFilter, EventWhereInput>
  }, "id">

  export type DestinationOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    quota?: SortOrder
    isOpen?: SortOrder
    eventId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: DestinationCountOrderByAggregateInput
    _avg?: DestinationAvgOrderByAggregateInput
    _max?: DestinationMaxOrderByAggregateInput
    _min?: DestinationMinOrderByAggregateInput
    _sum?: DestinationSumOrderByAggregateInput
  }

  export type DestinationScalarWhereWithAggregatesInput = {
    AND?: DestinationScalarWhereWithAggregatesInput | DestinationScalarWhereWithAggregatesInput[]
    OR?: DestinationScalarWhereWithAggregatesInput[]
    NOT?: DestinationScalarWhereWithAggregatesInput | DestinationScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Destination"> | number
    name?: StringWithAggregatesFilter<"Destination"> | string
    quota?: IntWithAggregatesFilter<"Destination"> | number
    isOpen?: BoolWithAggregatesFilter<"Destination"> | boolean
    eventId?: IntWithAggregatesFilter<"Destination"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Destination"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Destination"> | Date | string
  }

  export type ArmadaWhereInput = {
    AND?: ArmadaWhereInput | ArmadaWhereInput[]
    OR?: ArmadaWhereInput[]
    NOT?: ArmadaWhereInput | ArmadaWhereInput[]
    id?: IntFilter<"Armada"> | number
    name?: StringFilter<"Armada"> | string
    address?: StringNullableFilter<"Armada"> | string | null
    phone?: StringNullableFilter<"Armada"> | string | null
    terminal?: StringNullableFilter<"Armada"> | string | null
    status?: BoolFilter<"Armada"> | boolean
    destinationId?: IntFilter<"Armada"> | number
    createdAt?: DateTimeFilter<"Armada"> | Date | string
    updatedAt?: DateTimeFilter<"Armada"> | Date | string
    destination?: XOR<DestinationScalarRelationFilter, DestinationWhereInput>
    buses?: BusListRelationFilter
  }

  export type ArmadaOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    address?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    terminal?: SortOrderInput | SortOrder
    status?: SortOrder
    destinationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    destination?: DestinationOrderByWithRelationInput
    buses?: BusOrderByRelationAggregateInput
  }

  export type ArmadaWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: ArmadaWhereInput | ArmadaWhereInput[]
    OR?: ArmadaWhereInput[]
    NOT?: ArmadaWhereInput | ArmadaWhereInput[]
    name?: StringFilter<"Armada"> | string
    address?: StringNullableFilter<"Armada"> | string | null
    phone?: StringNullableFilter<"Armada"> | string | null
    terminal?: StringNullableFilter<"Armada"> | string | null
    status?: BoolFilter<"Armada"> | boolean
    destinationId?: IntFilter<"Armada"> | number
    createdAt?: DateTimeFilter<"Armada"> | Date | string
    updatedAt?: DateTimeFilter<"Armada"> | Date | string
    destination?: XOR<DestinationScalarRelationFilter, DestinationWhereInput>
    buses?: BusListRelationFilter
  }, "id">

  export type ArmadaOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    address?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    terminal?: SortOrderInput | SortOrder
    status?: SortOrder
    destinationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ArmadaCountOrderByAggregateInput
    _avg?: ArmadaAvgOrderByAggregateInput
    _max?: ArmadaMaxOrderByAggregateInput
    _min?: ArmadaMinOrderByAggregateInput
    _sum?: ArmadaSumOrderByAggregateInput
  }

  export type ArmadaScalarWhereWithAggregatesInput = {
    AND?: ArmadaScalarWhereWithAggregatesInput | ArmadaScalarWhereWithAggregatesInput[]
    OR?: ArmadaScalarWhereWithAggregatesInput[]
    NOT?: ArmadaScalarWhereWithAggregatesInput | ArmadaScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Armada"> | number
    name?: StringWithAggregatesFilter<"Armada"> | string
    address?: StringNullableWithAggregatesFilter<"Armada"> | string | null
    phone?: StringNullableWithAggregatesFilter<"Armada"> | string | null
    terminal?: StringNullableWithAggregatesFilter<"Armada"> | string | null
    status?: BoolWithAggregatesFilter<"Armada"> | boolean
    destinationId?: IntWithAggregatesFilter<"Armada"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Armada"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Armada"> | Date | string
  }

  export type BusWhereInput = {
    AND?: BusWhereInput | BusWhereInput[]
    OR?: BusWhereInput[]
    NOT?: BusWhereInput | BusWhereInput[]
    id?: IntFilter<"Bus"> | number
    name?: StringFilter<"Bus"> | string
    nopol?: StringFilter<"Bus"> | string
    seats?: IntFilter<"Bus"> | number
    destinationId?: IntFilter<"Bus"> | number
    createdAt?: DateTimeFilter<"Bus"> | Date | string
    updatedAt?: DateTimeFilter<"Bus"> | Date | string
    armadaId?: IntFilter<"Bus"> | number
    status?: StringFilter<"Bus"> | string
    armada?: XOR<ArmadaScalarRelationFilter, ArmadaWhereInput>
    destination?: XOR<DestinationScalarRelationFilter, DestinationWhereInput>
    registrants?: RegistrantListRelationFilter
  }

  export type BusOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    nopol?: SortOrder
    seats?: SortOrder
    destinationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    armadaId?: SortOrder
    status?: SortOrder
    armada?: ArmadaOrderByWithRelationInput
    destination?: DestinationOrderByWithRelationInput
    registrants?: RegistrantOrderByRelationAggregateInput
  }

  export type BusWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    nopol?: string
    AND?: BusWhereInput | BusWhereInput[]
    OR?: BusWhereInput[]
    NOT?: BusWhereInput | BusWhereInput[]
    name?: StringFilter<"Bus"> | string
    seats?: IntFilter<"Bus"> | number
    destinationId?: IntFilter<"Bus"> | number
    createdAt?: DateTimeFilter<"Bus"> | Date | string
    updatedAt?: DateTimeFilter<"Bus"> | Date | string
    armadaId?: IntFilter<"Bus"> | number
    status?: StringFilter<"Bus"> | string
    armada?: XOR<ArmadaScalarRelationFilter, ArmadaWhereInput>
    destination?: XOR<DestinationScalarRelationFilter, DestinationWhereInput>
    registrants?: RegistrantListRelationFilter
  }, "id" | "nopol">

  export type BusOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    nopol?: SortOrder
    seats?: SortOrder
    destinationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    armadaId?: SortOrder
    status?: SortOrder
    _count?: BusCountOrderByAggregateInput
    _avg?: BusAvgOrderByAggregateInput
    _max?: BusMaxOrderByAggregateInput
    _min?: BusMinOrderByAggregateInput
    _sum?: BusSumOrderByAggregateInput
  }

  export type BusScalarWhereWithAggregatesInput = {
    AND?: BusScalarWhereWithAggregatesInput | BusScalarWhereWithAggregatesInput[]
    OR?: BusScalarWhereWithAggregatesInput[]
    NOT?: BusScalarWhereWithAggregatesInput | BusScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Bus"> | number
    name?: StringWithAggregatesFilter<"Bus"> | string
    nopol?: StringWithAggregatesFilter<"Bus"> | string
    seats?: IntWithAggregatesFilter<"Bus"> | number
    destinationId?: IntWithAggregatesFilter<"Bus"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Bus"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Bus"> | Date | string
    armadaId?: IntWithAggregatesFilter<"Bus"> | number
    status?: StringWithAggregatesFilter<"Bus"> | string
  }

  export type AppConfigWhereInput = {
    AND?: AppConfigWhereInput | AppConfigWhereInput[]
    OR?: AppConfigWhereInput[]
    NOT?: AppConfigWhereInput | AppConfigWhereInput[]
    id?: IntFilter<"AppConfig"> | number
    key?: StringFilter<"AppConfig"> | string
    value?: StringFilter<"AppConfig"> | string
  }

  export type AppConfigOrderByWithRelationInput = {
    id?: SortOrder
    key?: SortOrder
    value?: SortOrder
  }

  export type AppConfigWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    key?: string
    AND?: AppConfigWhereInput | AppConfigWhereInput[]
    OR?: AppConfigWhereInput[]
    NOT?: AppConfigWhereInput | AppConfigWhereInput[]
    value?: StringFilter<"AppConfig"> | string
  }, "id" | "key">

  export type AppConfigOrderByWithAggregationInput = {
    id?: SortOrder
    key?: SortOrder
    value?: SortOrder
    _count?: AppConfigCountOrderByAggregateInput
    _avg?: AppConfigAvgOrderByAggregateInput
    _max?: AppConfigMaxOrderByAggregateInput
    _min?: AppConfigMinOrderByAggregateInput
    _sum?: AppConfigSumOrderByAggregateInput
  }

  export type AppConfigScalarWhereWithAggregatesInput = {
    AND?: AppConfigScalarWhereWithAggregatesInput | AppConfigScalarWhereWithAggregatesInput[]
    OR?: AppConfigScalarWhereWithAggregatesInput[]
    NOT?: AppConfigScalarWhereWithAggregatesInput | AppConfigScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"AppConfig"> | number
    key?: StringWithAggregatesFilter<"AppConfig"> | string
    value?: StringWithAggregatesFilter<"AppConfig"> | string
  }

  export type RegistrantWhereInput = {
    AND?: RegistrantWhereInput | RegistrantWhereInput[]
    OR?: RegistrantWhereInput[]
    NOT?: RegistrantWhereInput | RegistrantWhereInput[]
    id?: StringFilter<"Registrant"> | string
    nik?: StringFilter<"Registrant"> | string
    eventId?: IntFilter<"Registrant"> | number
    nama?: StringFilter<"Registrant"> | string
    phone?: StringFilter<"Registrant"> | string
    email?: StringNullableFilter<"Registrant"> | string | null
    asal?: StringNullableFilter<"Registrant"> | string | null
    tujuan?: StringFilter<"Registrant"> | string
    status?: StringFilter<"Registrant"> | string
    createdAt?: DateTimeFilter<"Registrant"> | Date | string
    updatedAt?: DateTimeFilter<"Registrant"> | Date | string
    ktpUrl?: StringNullableFilter<"Registrant"> | string | null
    busId?: IntNullableFilter<"Registrant"> | number | null
    bookingCode?: StringNullableFilter<"Registrant"> | string | null
    alamat_saat_ini?: StringNullableFilter<"Registrant"> | string | null
    hubungan?: StringNullableFilter<"Registrant"> | string | null
    parentId?: StringNullableFilter<"Registrant"> | string | null
    tanggal_lahir?: DateTimeNullableFilter<"Registrant"> | Date | string | null
    tempat_lahir?: StringNullableFilter<"Registrant"> | string | null
    seatNumber?: StringNullableFilter<"Registrant"> | string | null
    ticketCode?: StringNullableFilter<"Registrant"> | string | null
    jenisKelamin?: StringNullableFilter<"Registrant"> | string | null
    rejectionReason?: StringNullableFilter<"Registrant"> | string | null
    bus?: XOR<BusNullableScalarRelationFilter, BusWhereInput> | null
    event?: XOR<EventScalarRelationFilter, EventWhereInput>
  }

  export type RegistrantOrderByWithRelationInput = {
    id?: SortOrder
    nik?: SortOrder
    eventId?: SortOrder
    nama?: SortOrder
    phone?: SortOrder
    email?: SortOrderInput | SortOrder
    asal?: SortOrderInput | SortOrder
    tujuan?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    ktpUrl?: SortOrderInput | SortOrder
    busId?: SortOrderInput | SortOrder
    bookingCode?: SortOrderInput | SortOrder
    alamat_saat_ini?: SortOrderInput | SortOrder
    hubungan?: SortOrderInput | SortOrder
    parentId?: SortOrderInput | SortOrder
    tanggal_lahir?: SortOrderInput | SortOrder
    tempat_lahir?: SortOrderInput | SortOrder
    seatNumber?: SortOrderInput | SortOrder
    ticketCode?: SortOrderInput | SortOrder
    jenisKelamin?: SortOrderInput | SortOrder
    rejectionReason?: SortOrderInput | SortOrder
    bus?: BusOrderByWithRelationInput
    event?: EventOrderByWithRelationInput
  }

  export type RegistrantWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    nik_eventId?: RegistrantNikEventIdCompoundUniqueInput
    AND?: RegistrantWhereInput | RegistrantWhereInput[]
    OR?: RegistrantWhereInput[]
    NOT?: RegistrantWhereInput | RegistrantWhereInput[]
    nik?: StringFilter<"Registrant"> | string
    eventId?: IntFilter<"Registrant"> | number
    nama?: StringFilter<"Registrant"> | string
    phone?: StringFilter<"Registrant"> | string
    email?: StringNullableFilter<"Registrant"> | string | null
    asal?: StringNullableFilter<"Registrant"> | string | null
    tujuan?: StringFilter<"Registrant"> | string
    status?: StringFilter<"Registrant"> | string
    createdAt?: DateTimeFilter<"Registrant"> | Date | string
    updatedAt?: DateTimeFilter<"Registrant"> | Date | string
    ktpUrl?: StringNullableFilter<"Registrant"> | string | null
    busId?: IntNullableFilter<"Registrant"> | number | null
    bookingCode?: StringNullableFilter<"Registrant"> | string | null
    alamat_saat_ini?: StringNullableFilter<"Registrant"> | string | null
    hubungan?: StringNullableFilter<"Registrant"> | string | null
    parentId?: StringNullableFilter<"Registrant"> | string | null
    tanggal_lahir?: DateTimeNullableFilter<"Registrant"> | Date | string | null
    tempat_lahir?: StringNullableFilter<"Registrant"> | string | null
    seatNumber?: StringNullableFilter<"Registrant"> | string | null
    ticketCode?: StringNullableFilter<"Registrant"> | string | null
    jenisKelamin?: StringNullableFilter<"Registrant"> | string | null
    rejectionReason?: StringNullableFilter<"Registrant"> | string | null
    bus?: XOR<BusNullableScalarRelationFilter, BusWhereInput> | null
    event?: XOR<EventScalarRelationFilter, EventWhereInput>
  }, "id" | "nik_eventId">

  export type RegistrantOrderByWithAggregationInput = {
    id?: SortOrder
    nik?: SortOrder
    eventId?: SortOrder
    nama?: SortOrder
    phone?: SortOrder
    email?: SortOrderInput | SortOrder
    asal?: SortOrderInput | SortOrder
    tujuan?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    ktpUrl?: SortOrderInput | SortOrder
    busId?: SortOrderInput | SortOrder
    bookingCode?: SortOrderInput | SortOrder
    alamat_saat_ini?: SortOrderInput | SortOrder
    hubungan?: SortOrderInput | SortOrder
    parentId?: SortOrderInput | SortOrder
    tanggal_lahir?: SortOrderInput | SortOrder
    tempat_lahir?: SortOrderInput | SortOrder
    seatNumber?: SortOrderInput | SortOrder
    ticketCode?: SortOrderInput | SortOrder
    jenisKelamin?: SortOrderInput | SortOrder
    rejectionReason?: SortOrderInput | SortOrder
    _count?: RegistrantCountOrderByAggregateInput
    _avg?: RegistrantAvgOrderByAggregateInput
    _max?: RegistrantMaxOrderByAggregateInput
    _min?: RegistrantMinOrderByAggregateInput
    _sum?: RegistrantSumOrderByAggregateInput
  }

  export type RegistrantScalarWhereWithAggregatesInput = {
    AND?: RegistrantScalarWhereWithAggregatesInput | RegistrantScalarWhereWithAggregatesInput[]
    OR?: RegistrantScalarWhereWithAggregatesInput[]
    NOT?: RegistrantScalarWhereWithAggregatesInput | RegistrantScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Registrant"> | string
    nik?: StringWithAggregatesFilter<"Registrant"> | string
    eventId?: IntWithAggregatesFilter<"Registrant"> | number
    nama?: StringWithAggregatesFilter<"Registrant"> | string
    phone?: StringWithAggregatesFilter<"Registrant"> | string
    email?: StringNullableWithAggregatesFilter<"Registrant"> | string | null
    asal?: StringNullableWithAggregatesFilter<"Registrant"> | string | null
    tujuan?: StringWithAggregatesFilter<"Registrant"> | string
    status?: StringWithAggregatesFilter<"Registrant"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Registrant"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Registrant"> | Date | string
    ktpUrl?: StringNullableWithAggregatesFilter<"Registrant"> | string | null
    busId?: IntNullableWithAggregatesFilter<"Registrant"> | number | null
    bookingCode?: StringNullableWithAggregatesFilter<"Registrant"> | string | null
    alamat_saat_ini?: StringNullableWithAggregatesFilter<"Registrant"> | string | null
    hubungan?: StringNullableWithAggregatesFilter<"Registrant"> | string | null
    parentId?: StringNullableWithAggregatesFilter<"Registrant"> | string | null
    tanggal_lahir?: DateTimeNullableWithAggregatesFilter<"Registrant"> | Date | string | null
    tempat_lahir?: StringNullableWithAggregatesFilter<"Registrant"> | string | null
    seatNumber?: StringNullableWithAggregatesFilter<"Registrant"> | string | null
    ticketCode?: StringNullableWithAggregatesFilter<"Registrant"> | string | null
    jenisKelamin?: StringNullableWithAggregatesFilter<"Registrant"> | string | null
    rejectionReason?: StringNullableWithAggregatesFilter<"Registrant"> | string | null
  }

  export type EventCreateInput = {
    name: string
    startDate: Date | string
    endDate: Date | string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    cancellationDeadline?: Date | string | null
    departureDate?: Date | string | null
    destinations?: DestinationCreateNestedManyWithoutEventInput
    registrants?: RegistrantCreateNestedManyWithoutEventInput
  }

  export type EventUncheckedCreateInput = {
    id?: number
    name: string
    startDate: Date | string
    endDate: Date | string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    cancellationDeadline?: Date | string | null
    departureDate?: Date | string | null
    destinations?: DestinationUncheckedCreateNestedManyWithoutEventInput
    registrants?: RegistrantUncheckedCreateNestedManyWithoutEventInput
  }

  export type EventUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cancellationDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    destinations?: DestinationUpdateManyWithoutEventNestedInput
    registrants?: RegistrantUpdateManyWithoutEventNestedInput
  }

  export type EventUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cancellationDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    destinations?: DestinationUncheckedUpdateManyWithoutEventNestedInput
    registrants?: RegistrantUncheckedUpdateManyWithoutEventNestedInput
  }

  export type EventCreateManyInput = {
    id?: number
    name: string
    startDate: Date | string
    endDate: Date | string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    cancellationDeadline?: Date | string | null
    departureDate?: Date | string | null
  }

  export type EventUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cancellationDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type EventUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cancellationDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type DestinationCreateInput = {
    name: string
    quota: number
    isOpen?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    armadas?: ArmadaCreateNestedManyWithoutDestinationInput
    buses?: BusCreateNestedManyWithoutDestinationInput
    event: EventCreateNestedOneWithoutDestinationsInput
  }

  export type DestinationUncheckedCreateInput = {
    id?: number
    name: string
    quota: number
    isOpen?: boolean
    eventId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    armadas?: ArmadaUncheckedCreateNestedManyWithoutDestinationInput
    buses?: BusUncheckedCreateNestedManyWithoutDestinationInput
  }

  export type DestinationUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    armadas?: ArmadaUpdateManyWithoutDestinationNestedInput
    buses?: BusUpdateManyWithoutDestinationNestedInput
    event?: EventUpdateOneRequiredWithoutDestinationsNestedInput
  }

  export type DestinationUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    eventId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    armadas?: ArmadaUncheckedUpdateManyWithoutDestinationNestedInput
    buses?: BusUncheckedUpdateManyWithoutDestinationNestedInput
  }

  export type DestinationCreateManyInput = {
    id?: number
    name: string
    quota: number
    isOpen?: boolean
    eventId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DestinationUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DestinationUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    eventId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArmadaCreateInput = {
    name: string
    address?: string | null
    phone?: string | null
    terminal?: string | null
    status?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    destination: DestinationCreateNestedOneWithoutArmadasInput
    buses?: BusCreateNestedManyWithoutArmadaInput
  }

  export type ArmadaUncheckedCreateInput = {
    id?: number
    name: string
    address?: string | null
    phone?: string | null
    terminal?: string | null
    status?: boolean
    destinationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    buses?: BusUncheckedCreateNestedManyWithoutArmadaInput
  }

  export type ArmadaUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    terminal?: NullableStringFieldUpdateOperationsInput | string | null
    status?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    destination?: DestinationUpdateOneRequiredWithoutArmadasNestedInput
    buses?: BusUpdateManyWithoutArmadaNestedInput
  }

  export type ArmadaUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    terminal?: NullableStringFieldUpdateOperationsInput | string | null
    status?: BoolFieldUpdateOperationsInput | boolean
    destinationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    buses?: BusUncheckedUpdateManyWithoutArmadaNestedInput
  }

  export type ArmadaCreateManyInput = {
    id?: number
    name: string
    address?: string | null
    phone?: string | null
    terminal?: string | null
    status?: boolean
    destinationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ArmadaUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    terminal?: NullableStringFieldUpdateOperationsInput | string | null
    status?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArmadaUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    terminal?: NullableStringFieldUpdateOperationsInput | string | null
    status?: BoolFieldUpdateOperationsInput | boolean
    destinationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BusCreateInput = {
    name: string
    nopol: string
    seats: number
    createdAt?: Date | string
    updatedAt?: Date | string
    status?: string
    armada: ArmadaCreateNestedOneWithoutBusesInput
    destination: DestinationCreateNestedOneWithoutBusesInput
    registrants?: RegistrantCreateNestedManyWithoutBusInput
  }

  export type BusUncheckedCreateInput = {
    id?: number
    name: string
    nopol: string
    seats: number
    destinationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    armadaId: number
    status?: string
    registrants?: RegistrantUncheckedCreateNestedManyWithoutBusInput
  }

  export type BusUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    armada?: ArmadaUpdateOneRequiredWithoutBusesNestedInput
    destination?: DestinationUpdateOneRequiredWithoutBusesNestedInput
    registrants?: RegistrantUpdateManyWithoutBusNestedInput
  }

  export type BusUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    armadaId?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    registrants?: RegistrantUncheckedUpdateManyWithoutBusNestedInput
  }

  export type BusCreateManyInput = {
    id?: number
    name: string
    nopol: string
    seats: number
    destinationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    armadaId: number
    status?: string
  }

  export type BusUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type BusUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    armadaId?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
  }

  export type AppConfigCreateInput = {
    key: string
    value: string
  }

  export type AppConfigUncheckedCreateInput = {
    id?: number
    key: string
    value: string
  }

  export type AppConfigUpdateInput = {
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
  }

  export type AppConfigUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
  }

  export type AppConfigCreateManyInput = {
    id?: number
    key: string
    value: string
  }

  export type AppConfigUpdateManyMutationInput = {
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
  }

  export type AppConfigUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
  }

  export type RegistrantCreateInput = {
    id?: string
    nik: string
    nama: string
    phone: string
    email?: string | null
    asal?: string | null
    tujuan: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    ktpUrl?: string | null
    bookingCode?: string | null
    alamat_saat_ini?: string | null
    hubungan?: string | null
    parentId?: string | null
    tanggal_lahir?: Date | string | null
    tempat_lahir?: string | null
    seatNumber?: string | null
    ticketCode?: string | null
    jenisKelamin?: string | null
    rejectionReason?: string | null
    bus?: BusCreateNestedOneWithoutRegistrantsInput
    event?: EventCreateNestedOneWithoutRegistrantsInput
  }

  export type RegistrantUncheckedCreateInput = {
    id?: string
    nik: string
    eventId?: number
    nama: string
    phone: string
    email?: string | null
    asal?: string | null
    tujuan: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    ktpUrl?: string | null
    busId?: number | null
    bookingCode?: string | null
    alamat_saat_ini?: string | null
    hubungan?: string | null
    parentId?: string | null
    tanggal_lahir?: Date | string | null
    tempat_lahir?: string | null
    seatNumber?: string | null
    ticketCode?: string | null
    jenisKelamin?: string | null
    rejectionReason?: string | null
  }

  export type RegistrantUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nik?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    asal?: NullableStringFieldUpdateOperationsInput | string | null
    tujuan?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ktpUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bookingCode?: NullableStringFieldUpdateOperationsInput | string | null
    alamat_saat_ini?: NullableStringFieldUpdateOperationsInput | string | null
    hubungan?: NullableStringFieldUpdateOperationsInput | string | null
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    tanggal_lahir?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tempat_lahir?: NullableStringFieldUpdateOperationsInput | string | null
    seatNumber?: NullableStringFieldUpdateOperationsInput | string | null
    ticketCode?: NullableStringFieldUpdateOperationsInput | string | null
    jenisKelamin?: NullableStringFieldUpdateOperationsInput | string | null
    rejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    bus?: BusUpdateOneWithoutRegistrantsNestedInput
    event?: EventUpdateOneRequiredWithoutRegistrantsNestedInput
  }

  export type RegistrantUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nik?: StringFieldUpdateOperationsInput | string
    eventId?: IntFieldUpdateOperationsInput | number
    nama?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    asal?: NullableStringFieldUpdateOperationsInput | string | null
    tujuan?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ktpUrl?: NullableStringFieldUpdateOperationsInput | string | null
    busId?: NullableIntFieldUpdateOperationsInput | number | null
    bookingCode?: NullableStringFieldUpdateOperationsInput | string | null
    alamat_saat_ini?: NullableStringFieldUpdateOperationsInput | string | null
    hubungan?: NullableStringFieldUpdateOperationsInput | string | null
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    tanggal_lahir?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tempat_lahir?: NullableStringFieldUpdateOperationsInput | string | null
    seatNumber?: NullableStringFieldUpdateOperationsInput | string | null
    ticketCode?: NullableStringFieldUpdateOperationsInput | string | null
    jenisKelamin?: NullableStringFieldUpdateOperationsInput | string | null
    rejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RegistrantCreateManyInput = {
    id?: string
    nik: string
    eventId?: number
    nama: string
    phone: string
    email?: string | null
    asal?: string | null
    tujuan: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    ktpUrl?: string | null
    busId?: number | null
    bookingCode?: string | null
    alamat_saat_ini?: string | null
    hubungan?: string | null
    parentId?: string | null
    tanggal_lahir?: Date | string | null
    tempat_lahir?: string | null
    seatNumber?: string | null
    ticketCode?: string | null
    jenisKelamin?: string | null
    rejectionReason?: string | null
  }

  export type RegistrantUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nik?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    asal?: NullableStringFieldUpdateOperationsInput | string | null
    tujuan?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ktpUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bookingCode?: NullableStringFieldUpdateOperationsInput | string | null
    alamat_saat_ini?: NullableStringFieldUpdateOperationsInput | string | null
    hubungan?: NullableStringFieldUpdateOperationsInput | string | null
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    tanggal_lahir?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tempat_lahir?: NullableStringFieldUpdateOperationsInput | string | null
    seatNumber?: NullableStringFieldUpdateOperationsInput | string | null
    ticketCode?: NullableStringFieldUpdateOperationsInput | string | null
    jenisKelamin?: NullableStringFieldUpdateOperationsInput | string | null
    rejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RegistrantUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nik?: StringFieldUpdateOperationsInput | string
    eventId?: IntFieldUpdateOperationsInput | number
    nama?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    asal?: NullableStringFieldUpdateOperationsInput | string | null
    tujuan?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ktpUrl?: NullableStringFieldUpdateOperationsInput | string | null
    busId?: NullableIntFieldUpdateOperationsInput | number | null
    bookingCode?: NullableStringFieldUpdateOperationsInput | string | null
    alamat_saat_ini?: NullableStringFieldUpdateOperationsInput | string | null
    hubungan?: NullableStringFieldUpdateOperationsInput | string | null
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    tanggal_lahir?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tempat_lahir?: NullableStringFieldUpdateOperationsInput | string | null
    seatNumber?: NullableStringFieldUpdateOperationsInput | string | null
    ticketCode?: NullableStringFieldUpdateOperationsInput | string | null
    jenisKelamin?: NullableStringFieldUpdateOperationsInput | string | null
    rejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type DestinationListRelationFilter = {
    every?: DestinationWhereInput
    some?: DestinationWhereInput
    none?: DestinationWhereInput
  }

  export type RegistrantListRelationFilter = {
    every?: RegistrantWhereInput
    some?: RegistrantWhereInput
    none?: RegistrantWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type DestinationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RegistrantOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type EventCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    cancellationDeadline?: SortOrder
    departureDate?: SortOrder
  }

  export type EventAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type EventMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    cancellationDeadline?: SortOrder
    departureDate?: SortOrder
  }

  export type EventMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    cancellationDeadline?: SortOrder
    departureDate?: SortOrder
  }

  export type EventSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type ArmadaListRelationFilter = {
    every?: ArmadaWhereInput
    some?: ArmadaWhereInput
    none?: ArmadaWhereInput
  }

  export type BusListRelationFilter = {
    every?: BusWhereInput
    some?: BusWhereInput
    none?: BusWhereInput
  }

  export type EventScalarRelationFilter = {
    is?: EventWhereInput
    isNot?: EventWhereInput
  }

  export type ArmadaOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type BusOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DestinationCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    quota?: SortOrder
    isOpen?: SortOrder
    eventId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DestinationAvgOrderByAggregateInput = {
    id?: SortOrder
    quota?: SortOrder
    eventId?: SortOrder
  }

  export type DestinationMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    quota?: SortOrder
    isOpen?: SortOrder
    eventId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DestinationMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    quota?: SortOrder
    isOpen?: SortOrder
    eventId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DestinationSumOrderByAggregateInput = {
    id?: SortOrder
    quota?: SortOrder
    eventId?: SortOrder
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DestinationScalarRelationFilter = {
    is?: DestinationWhereInput
    isNot?: DestinationWhereInput
  }

  export type ArmadaCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    address?: SortOrder
    phone?: SortOrder
    terminal?: SortOrder
    status?: SortOrder
    destinationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ArmadaAvgOrderByAggregateInput = {
    id?: SortOrder
    destinationId?: SortOrder
  }

  export type ArmadaMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    address?: SortOrder
    phone?: SortOrder
    terminal?: SortOrder
    status?: SortOrder
    destinationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ArmadaMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    address?: SortOrder
    phone?: SortOrder
    terminal?: SortOrder
    status?: SortOrder
    destinationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ArmadaSumOrderByAggregateInput = {
    id?: SortOrder
    destinationId?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type ArmadaScalarRelationFilter = {
    is?: ArmadaWhereInput
    isNot?: ArmadaWhereInput
  }

  export type BusCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    nopol?: SortOrder
    seats?: SortOrder
    destinationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    armadaId?: SortOrder
    status?: SortOrder
  }

  export type BusAvgOrderByAggregateInput = {
    id?: SortOrder
    seats?: SortOrder
    destinationId?: SortOrder
    armadaId?: SortOrder
  }

  export type BusMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    nopol?: SortOrder
    seats?: SortOrder
    destinationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    armadaId?: SortOrder
    status?: SortOrder
  }

  export type BusMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    nopol?: SortOrder
    seats?: SortOrder
    destinationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    armadaId?: SortOrder
    status?: SortOrder
  }

  export type BusSumOrderByAggregateInput = {
    id?: SortOrder
    seats?: SortOrder
    destinationId?: SortOrder
    armadaId?: SortOrder
  }

  export type AppConfigCountOrderByAggregateInput = {
    id?: SortOrder
    key?: SortOrder
    value?: SortOrder
  }

  export type AppConfigAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type AppConfigMaxOrderByAggregateInput = {
    id?: SortOrder
    key?: SortOrder
    value?: SortOrder
  }

  export type AppConfigMinOrderByAggregateInput = {
    id?: SortOrder
    key?: SortOrder
    value?: SortOrder
  }

  export type AppConfigSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type BusNullableScalarRelationFilter = {
    is?: BusWhereInput | null
    isNot?: BusWhereInput | null
  }

  export type RegistrantNikEventIdCompoundUniqueInput = {
    nik: string
    eventId: number
  }

  export type RegistrantCountOrderByAggregateInput = {
    id?: SortOrder
    nik?: SortOrder
    eventId?: SortOrder
    nama?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    asal?: SortOrder
    tujuan?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    ktpUrl?: SortOrder
    busId?: SortOrder
    bookingCode?: SortOrder
    alamat_saat_ini?: SortOrder
    hubungan?: SortOrder
    parentId?: SortOrder
    tanggal_lahir?: SortOrder
    tempat_lahir?: SortOrder
    seatNumber?: SortOrder
    ticketCode?: SortOrder
    jenisKelamin?: SortOrder
    rejectionReason?: SortOrder
  }

  export type RegistrantAvgOrderByAggregateInput = {
    eventId?: SortOrder
    busId?: SortOrder
  }

  export type RegistrantMaxOrderByAggregateInput = {
    id?: SortOrder
    nik?: SortOrder
    eventId?: SortOrder
    nama?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    asal?: SortOrder
    tujuan?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    ktpUrl?: SortOrder
    busId?: SortOrder
    bookingCode?: SortOrder
    alamat_saat_ini?: SortOrder
    hubungan?: SortOrder
    parentId?: SortOrder
    tanggal_lahir?: SortOrder
    tempat_lahir?: SortOrder
    seatNumber?: SortOrder
    ticketCode?: SortOrder
    jenisKelamin?: SortOrder
    rejectionReason?: SortOrder
  }

  export type RegistrantMinOrderByAggregateInput = {
    id?: SortOrder
    nik?: SortOrder
    eventId?: SortOrder
    nama?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    asal?: SortOrder
    tujuan?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    ktpUrl?: SortOrder
    busId?: SortOrder
    bookingCode?: SortOrder
    alamat_saat_ini?: SortOrder
    hubungan?: SortOrder
    parentId?: SortOrder
    tanggal_lahir?: SortOrder
    tempat_lahir?: SortOrder
    seatNumber?: SortOrder
    ticketCode?: SortOrder
    jenisKelamin?: SortOrder
    rejectionReason?: SortOrder
  }

  export type RegistrantSumOrderByAggregateInput = {
    eventId?: SortOrder
    busId?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type DestinationCreateNestedManyWithoutEventInput = {
    create?: XOR<DestinationCreateWithoutEventInput, DestinationUncheckedCreateWithoutEventInput> | DestinationCreateWithoutEventInput[] | DestinationUncheckedCreateWithoutEventInput[]
    connectOrCreate?: DestinationCreateOrConnectWithoutEventInput | DestinationCreateOrConnectWithoutEventInput[]
    createMany?: DestinationCreateManyEventInputEnvelope
    connect?: DestinationWhereUniqueInput | DestinationWhereUniqueInput[]
  }

  export type RegistrantCreateNestedManyWithoutEventInput = {
    create?: XOR<RegistrantCreateWithoutEventInput, RegistrantUncheckedCreateWithoutEventInput> | RegistrantCreateWithoutEventInput[] | RegistrantUncheckedCreateWithoutEventInput[]
    connectOrCreate?: RegistrantCreateOrConnectWithoutEventInput | RegistrantCreateOrConnectWithoutEventInput[]
    createMany?: RegistrantCreateManyEventInputEnvelope
    connect?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
  }

  export type DestinationUncheckedCreateNestedManyWithoutEventInput = {
    create?: XOR<DestinationCreateWithoutEventInput, DestinationUncheckedCreateWithoutEventInput> | DestinationCreateWithoutEventInput[] | DestinationUncheckedCreateWithoutEventInput[]
    connectOrCreate?: DestinationCreateOrConnectWithoutEventInput | DestinationCreateOrConnectWithoutEventInput[]
    createMany?: DestinationCreateManyEventInputEnvelope
    connect?: DestinationWhereUniqueInput | DestinationWhereUniqueInput[]
  }

  export type RegistrantUncheckedCreateNestedManyWithoutEventInput = {
    create?: XOR<RegistrantCreateWithoutEventInput, RegistrantUncheckedCreateWithoutEventInput> | RegistrantCreateWithoutEventInput[] | RegistrantUncheckedCreateWithoutEventInput[]
    connectOrCreate?: RegistrantCreateOrConnectWithoutEventInput | RegistrantCreateOrConnectWithoutEventInput[]
    createMany?: RegistrantCreateManyEventInputEnvelope
    connect?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type DestinationUpdateManyWithoutEventNestedInput = {
    create?: XOR<DestinationCreateWithoutEventInput, DestinationUncheckedCreateWithoutEventInput> | DestinationCreateWithoutEventInput[] | DestinationUncheckedCreateWithoutEventInput[]
    connectOrCreate?: DestinationCreateOrConnectWithoutEventInput | DestinationCreateOrConnectWithoutEventInput[]
    upsert?: DestinationUpsertWithWhereUniqueWithoutEventInput | DestinationUpsertWithWhereUniqueWithoutEventInput[]
    createMany?: DestinationCreateManyEventInputEnvelope
    set?: DestinationWhereUniqueInput | DestinationWhereUniqueInput[]
    disconnect?: DestinationWhereUniqueInput | DestinationWhereUniqueInput[]
    delete?: DestinationWhereUniqueInput | DestinationWhereUniqueInput[]
    connect?: DestinationWhereUniqueInput | DestinationWhereUniqueInput[]
    update?: DestinationUpdateWithWhereUniqueWithoutEventInput | DestinationUpdateWithWhereUniqueWithoutEventInput[]
    updateMany?: DestinationUpdateManyWithWhereWithoutEventInput | DestinationUpdateManyWithWhereWithoutEventInput[]
    deleteMany?: DestinationScalarWhereInput | DestinationScalarWhereInput[]
  }

  export type RegistrantUpdateManyWithoutEventNestedInput = {
    create?: XOR<RegistrantCreateWithoutEventInput, RegistrantUncheckedCreateWithoutEventInput> | RegistrantCreateWithoutEventInput[] | RegistrantUncheckedCreateWithoutEventInput[]
    connectOrCreate?: RegistrantCreateOrConnectWithoutEventInput | RegistrantCreateOrConnectWithoutEventInput[]
    upsert?: RegistrantUpsertWithWhereUniqueWithoutEventInput | RegistrantUpsertWithWhereUniqueWithoutEventInput[]
    createMany?: RegistrantCreateManyEventInputEnvelope
    set?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
    disconnect?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
    delete?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
    connect?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
    update?: RegistrantUpdateWithWhereUniqueWithoutEventInput | RegistrantUpdateWithWhereUniqueWithoutEventInput[]
    updateMany?: RegistrantUpdateManyWithWhereWithoutEventInput | RegistrantUpdateManyWithWhereWithoutEventInput[]
    deleteMany?: RegistrantScalarWhereInput | RegistrantScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DestinationUncheckedUpdateManyWithoutEventNestedInput = {
    create?: XOR<DestinationCreateWithoutEventInput, DestinationUncheckedCreateWithoutEventInput> | DestinationCreateWithoutEventInput[] | DestinationUncheckedCreateWithoutEventInput[]
    connectOrCreate?: DestinationCreateOrConnectWithoutEventInput | DestinationCreateOrConnectWithoutEventInput[]
    upsert?: DestinationUpsertWithWhereUniqueWithoutEventInput | DestinationUpsertWithWhereUniqueWithoutEventInput[]
    createMany?: DestinationCreateManyEventInputEnvelope
    set?: DestinationWhereUniqueInput | DestinationWhereUniqueInput[]
    disconnect?: DestinationWhereUniqueInput | DestinationWhereUniqueInput[]
    delete?: DestinationWhereUniqueInput | DestinationWhereUniqueInput[]
    connect?: DestinationWhereUniqueInput | DestinationWhereUniqueInput[]
    update?: DestinationUpdateWithWhereUniqueWithoutEventInput | DestinationUpdateWithWhereUniqueWithoutEventInput[]
    updateMany?: DestinationUpdateManyWithWhereWithoutEventInput | DestinationUpdateManyWithWhereWithoutEventInput[]
    deleteMany?: DestinationScalarWhereInput | DestinationScalarWhereInput[]
  }

  export type RegistrantUncheckedUpdateManyWithoutEventNestedInput = {
    create?: XOR<RegistrantCreateWithoutEventInput, RegistrantUncheckedCreateWithoutEventInput> | RegistrantCreateWithoutEventInput[] | RegistrantUncheckedCreateWithoutEventInput[]
    connectOrCreate?: RegistrantCreateOrConnectWithoutEventInput | RegistrantCreateOrConnectWithoutEventInput[]
    upsert?: RegistrantUpsertWithWhereUniqueWithoutEventInput | RegistrantUpsertWithWhereUniqueWithoutEventInput[]
    createMany?: RegistrantCreateManyEventInputEnvelope
    set?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
    disconnect?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
    delete?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
    connect?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
    update?: RegistrantUpdateWithWhereUniqueWithoutEventInput | RegistrantUpdateWithWhereUniqueWithoutEventInput[]
    updateMany?: RegistrantUpdateManyWithWhereWithoutEventInput | RegistrantUpdateManyWithWhereWithoutEventInput[]
    deleteMany?: RegistrantScalarWhereInput | RegistrantScalarWhereInput[]
  }

  export type ArmadaCreateNestedManyWithoutDestinationInput = {
    create?: XOR<ArmadaCreateWithoutDestinationInput, ArmadaUncheckedCreateWithoutDestinationInput> | ArmadaCreateWithoutDestinationInput[] | ArmadaUncheckedCreateWithoutDestinationInput[]
    connectOrCreate?: ArmadaCreateOrConnectWithoutDestinationInput | ArmadaCreateOrConnectWithoutDestinationInput[]
    createMany?: ArmadaCreateManyDestinationInputEnvelope
    connect?: ArmadaWhereUniqueInput | ArmadaWhereUniqueInput[]
  }

  export type BusCreateNestedManyWithoutDestinationInput = {
    create?: XOR<BusCreateWithoutDestinationInput, BusUncheckedCreateWithoutDestinationInput> | BusCreateWithoutDestinationInput[] | BusUncheckedCreateWithoutDestinationInput[]
    connectOrCreate?: BusCreateOrConnectWithoutDestinationInput | BusCreateOrConnectWithoutDestinationInput[]
    createMany?: BusCreateManyDestinationInputEnvelope
    connect?: BusWhereUniqueInput | BusWhereUniqueInput[]
  }

  export type EventCreateNestedOneWithoutDestinationsInput = {
    create?: XOR<EventCreateWithoutDestinationsInput, EventUncheckedCreateWithoutDestinationsInput>
    connectOrCreate?: EventCreateOrConnectWithoutDestinationsInput
    connect?: EventWhereUniqueInput
  }

  export type ArmadaUncheckedCreateNestedManyWithoutDestinationInput = {
    create?: XOR<ArmadaCreateWithoutDestinationInput, ArmadaUncheckedCreateWithoutDestinationInput> | ArmadaCreateWithoutDestinationInput[] | ArmadaUncheckedCreateWithoutDestinationInput[]
    connectOrCreate?: ArmadaCreateOrConnectWithoutDestinationInput | ArmadaCreateOrConnectWithoutDestinationInput[]
    createMany?: ArmadaCreateManyDestinationInputEnvelope
    connect?: ArmadaWhereUniqueInput | ArmadaWhereUniqueInput[]
  }

  export type BusUncheckedCreateNestedManyWithoutDestinationInput = {
    create?: XOR<BusCreateWithoutDestinationInput, BusUncheckedCreateWithoutDestinationInput> | BusCreateWithoutDestinationInput[] | BusUncheckedCreateWithoutDestinationInput[]
    connectOrCreate?: BusCreateOrConnectWithoutDestinationInput | BusCreateOrConnectWithoutDestinationInput[]
    createMany?: BusCreateManyDestinationInputEnvelope
    connect?: BusWhereUniqueInput | BusWhereUniqueInput[]
  }

  export type ArmadaUpdateManyWithoutDestinationNestedInput = {
    create?: XOR<ArmadaCreateWithoutDestinationInput, ArmadaUncheckedCreateWithoutDestinationInput> | ArmadaCreateWithoutDestinationInput[] | ArmadaUncheckedCreateWithoutDestinationInput[]
    connectOrCreate?: ArmadaCreateOrConnectWithoutDestinationInput | ArmadaCreateOrConnectWithoutDestinationInput[]
    upsert?: ArmadaUpsertWithWhereUniqueWithoutDestinationInput | ArmadaUpsertWithWhereUniqueWithoutDestinationInput[]
    createMany?: ArmadaCreateManyDestinationInputEnvelope
    set?: ArmadaWhereUniqueInput | ArmadaWhereUniqueInput[]
    disconnect?: ArmadaWhereUniqueInput | ArmadaWhereUniqueInput[]
    delete?: ArmadaWhereUniqueInput | ArmadaWhereUniqueInput[]
    connect?: ArmadaWhereUniqueInput | ArmadaWhereUniqueInput[]
    update?: ArmadaUpdateWithWhereUniqueWithoutDestinationInput | ArmadaUpdateWithWhereUniqueWithoutDestinationInput[]
    updateMany?: ArmadaUpdateManyWithWhereWithoutDestinationInput | ArmadaUpdateManyWithWhereWithoutDestinationInput[]
    deleteMany?: ArmadaScalarWhereInput | ArmadaScalarWhereInput[]
  }

  export type BusUpdateManyWithoutDestinationNestedInput = {
    create?: XOR<BusCreateWithoutDestinationInput, BusUncheckedCreateWithoutDestinationInput> | BusCreateWithoutDestinationInput[] | BusUncheckedCreateWithoutDestinationInput[]
    connectOrCreate?: BusCreateOrConnectWithoutDestinationInput | BusCreateOrConnectWithoutDestinationInput[]
    upsert?: BusUpsertWithWhereUniqueWithoutDestinationInput | BusUpsertWithWhereUniqueWithoutDestinationInput[]
    createMany?: BusCreateManyDestinationInputEnvelope
    set?: BusWhereUniqueInput | BusWhereUniqueInput[]
    disconnect?: BusWhereUniqueInput | BusWhereUniqueInput[]
    delete?: BusWhereUniqueInput | BusWhereUniqueInput[]
    connect?: BusWhereUniqueInput | BusWhereUniqueInput[]
    update?: BusUpdateWithWhereUniqueWithoutDestinationInput | BusUpdateWithWhereUniqueWithoutDestinationInput[]
    updateMany?: BusUpdateManyWithWhereWithoutDestinationInput | BusUpdateManyWithWhereWithoutDestinationInput[]
    deleteMany?: BusScalarWhereInput | BusScalarWhereInput[]
  }

  export type EventUpdateOneRequiredWithoutDestinationsNestedInput = {
    create?: XOR<EventCreateWithoutDestinationsInput, EventUncheckedCreateWithoutDestinationsInput>
    connectOrCreate?: EventCreateOrConnectWithoutDestinationsInput
    upsert?: EventUpsertWithoutDestinationsInput
    connect?: EventWhereUniqueInput
    update?: XOR<XOR<EventUpdateToOneWithWhereWithoutDestinationsInput, EventUpdateWithoutDestinationsInput>, EventUncheckedUpdateWithoutDestinationsInput>
  }

  export type ArmadaUncheckedUpdateManyWithoutDestinationNestedInput = {
    create?: XOR<ArmadaCreateWithoutDestinationInput, ArmadaUncheckedCreateWithoutDestinationInput> | ArmadaCreateWithoutDestinationInput[] | ArmadaUncheckedCreateWithoutDestinationInput[]
    connectOrCreate?: ArmadaCreateOrConnectWithoutDestinationInput | ArmadaCreateOrConnectWithoutDestinationInput[]
    upsert?: ArmadaUpsertWithWhereUniqueWithoutDestinationInput | ArmadaUpsertWithWhereUniqueWithoutDestinationInput[]
    createMany?: ArmadaCreateManyDestinationInputEnvelope
    set?: ArmadaWhereUniqueInput | ArmadaWhereUniqueInput[]
    disconnect?: ArmadaWhereUniqueInput | ArmadaWhereUniqueInput[]
    delete?: ArmadaWhereUniqueInput | ArmadaWhereUniqueInput[]
    connect?: ArmadaWhereUniqueInput | ArmadaWhereUniqueInput[]
    update?: ArmadaUpdateWithWhereUniqueWithoutDestinationInput | ArmadaUpdateWithWhereUniqueWithoutDestinationInput[]
    updateMany?: ArmadaUpdateManyWithWhereWithoutDestinationInput | ArmadaUpdateManyWithWhereWithoutDestinationInput[]
    deleteMany?: ArmadaScalarWhereInput | ArmadaScalarWhereInput[]
  }

  export type BusUncheckedUpdateManyWithoutDestinationNestedInput = {
    create?: XOR<BusCreateWithoutDestinationInput, BusUncheckedCreateWithoutDestinationInput> | BusCreateWithoutDestinationInput[] | BusUncheckedCreateWithoutDestinationInput[]
    connectOrCreate?: BusCreateOrConnectWithoutDestinationInput | BusCreateOrConnectWithoutDestinationInput[]
    upsert?: BusUpsertWithWhereUniqueWithoutDestinationInput | BusUpsertWithWhereUniqueWithoutDestinationInput[]
    createMany?: BusCreateManyDestinationInputEnvelope
    set?: BusWhereUniqueInput | BusWhereUniqueInput[]
    disconnect?: BusWhereUniqueInput | BusWhereUniqueInput[]
    delete?: BusWhereUniqueInput | BusWhereUniqueInput[]
    connect?: BusWhereUniqueInput | BusWhereUniqueInput[]
    update?: BusUpdateWithWhereUniqueWithoutDestinationInput | BusUpdateWithWhereUniqueWithoutDestinationInput[]
    updateMany?: BusUpdateManyWithWhereWithoutDestinationInput | BusUpdateManyWithWhereWithoutDestinationInput[]
    deleteMany?: BusScalarWhereInput | BusScalarWhereInput[]
  }

  export type DestinationCreateNestedOneWithoutArmadasInput = {
    create?: XOR<DestinationCreateWithoutArmadasInput, DestinationUncheckedCreateWithoutArmadasInput>
    connectOrCreate?: DestinationCreateOrConnectWithoutArmadasInput
    connect?: DestinationWhereUniqueInput
  }

  export type BusCreateNestedManyWithoutArmadaInput = {
    create?: XOR<BusCreateWithoutArmadaInput, BusUncheckedCreateWithoutArmadaInput> | BusCreateWithoutArmadaInput[] | BusUncheckedCreateWithoutArmadaInput[]
    connectOrCreate?: BusCreateOrConnectWithoutArmadaInput | BusCreateOrConnectWithoutArmadaInput[]
    createMany?: BusCreateManyArmadaInputEnvelope
    connect?: BusWhereUniqueInput | BusWhereUniqueInput[]
  }

  export type BusUncheckedCreateNestedManyWithoutArmadaInput = {
    create?: XOR<BusCreateWithoutArmadaInput, BusUncheckedCreateWithoutArmadaInput> | BusCreateWithoutArmadaInput[] | BusUncheckedCreateWithoutArmadaInput[]
    connectOrCreate?: BusCreateOrConnectWithoutArmadaInput | BusCreateOrConnectWithoutArmadaInput[]
    createMany?: BusCreateManyArmadaInputEnvelope
    connect?: BusWhereUniqueInput | BusWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DestinationUpdateOneRequiredWithoutArmadasNestedInput = {
    create?: XOR<DestinationCreateWithoutArmadasInput, DestinationUncheckedCreateWithoutArmadasInput>
    connectOrCreate?: DestinationCreateOrConnectWithoutArmadasInput
    upsert?: DestinationUpsertWithoutArmadasInput
    connect?: DestinationWhereUniqueInput
    update?: XOR<XOR<DestinationUpdateToOneWithWhereWithoutArmadasInput, DestinationUpdateWithoutArmadasInput>, DestinationUncheckedUpdateWithoutArmadasInput>
  }

  export type BusUpdateManyWithoutArmadaNestedInput = {
    create?: XOR<BusCreateWithoutArmadaInput, BusUncheckedCreateWithoutArmadaInput> | BusCreateWithoutArmadaInput[] | BusUncheckedCreateWithoutArmadaInput[]
    connectOrCreate?: BusCreateOrConnectWithoutArmadaInput | BusCreateOrConnectWithoutArmadaInput[]
    upsert?: BusUpsertWithWhereUniqueWithoutArmadaInput | BusUpsertWithWhereUniqueWithoutArmadaInput[]
    createMany?: BusCreateManyArmadaInputEnvelope
    set?: BusWhereUniqueInput | BusWhereUniqueInput[]
    disconnect?: BusWhereUniqueInput | BusWhereUniqueInput[]
    delete?: BusWhereUniqueInput | BusWhereUniqueInput[]
    connect?: BusWhereUniqueInput | BusWhereUniqueInput[]
    update?: BusUpdateWithWhereUniqueWithoutArmadaInput | BusUpdateWithWhereUniqueWithoutArmadaInput[]
    updateMany?: BusUpdateManyWithWhereWithoutArmadaInput | BusUpdateManyWithWhereWithoutArmadaInput[]
    deleteMany?: BusScalarWhereInput | BusScalarWhereInput[]
  }

  export type BusUncheckedUpdateManyWithoutArmadaNestedInput = {
    create?: XOR<BusCreateWithoutArmadaInput, BusUncheckedCreateWithoutArmadaInput> | BusCreateWithoutArmadaInput[] | BusUncheckedCreateWithoutArmadaInput[]
    connectOrCreate?: BusCreateOrConnectWithoutArmadaInput | BusCreateOrConnectWithoutArmadaInput[]
    upsert?: BusUpsertWithWhereUniqueWithoutArmadaInput | BusUpsertWithWhereUniqueWithoutArmadaInput[]
    createMany?: BusCreateManyArmadaInputEnvelope
    set?: BusWhereUniqueInput | BusWhereUniqueInput[]
    disconnect?: BusWhereUniqueInput | BusWhereUniqueInput[]
    delete?: BusWhereUniqueInput | BusWhereUniqueInput[]
    connect?: BusWhereUniqueInput | BusWhereUniqueInput[]
    update?: BusUpdateWithWhereUniqueWithoutArmadaInput | BusUpdateWithWhereUniqueWithoutArmadaInput[]
    updateMany?: BusUpdateManyWithWhereWithoutArmadaInput | BusUpdateManyWithWhereWithoutArmadaInput[]
    deleteMany?: BusScalarWhereInput | BusScalarWhereInput[]
  }

  export type ArmadaCreateNestedOneWithoutBusesInput = {
    create?: XOR<ArmadaCreateWithoutBusesInput, ArmadaUncheckedCreateWithoutBusesInput>
    connectOrCreate?: ArmadaCreateOrConnectWithoutBusesInput
    connect?: ArmadaWhereUniqueInput
  }

  export type DestinationCreateNestedOneWithoutBusesInput = {
    create?: XOR<DestinationCreateWithoutBusesInput, DestinationUncheckedCreateWithoutBusesInput>
    connectOrCreate?: DestinationCreateOrConnectWithoutBusesInput
    connect?: DestinationWhereUniqueInput
  }

  export type RegistrantCreateNestedManyWithoutBusInput = {
    create?: XOR<RegistrantCreateWithoutBusInput, RegistrantUncheckedCreateWithoutBusInput> | RegistrantCreateWithoutBusInput[] | RegistrantUncheckedCreateWithoutBusInput[]
    connectOrCreate?: RegistrantCreateOrConnectWithoutBusInput | RegistrantCreateOrConnectWithoutBusInput[]
    createMany?: RegistrantCreateManyBusInputEnvelope
    connect?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
  }

  export type RegistrantUncheckedCreateNestedManyWithoutBusInput = {
    create?: XOR<RegistrantCreateWithoutBusInput, RegistrantUncheckedCreateWithoutBusInput> | RegistrantCreateWithoutBusInput[] | RegistrantUncheckedCreateWithoutBusInput[]
    connectOrCreate?: RegistrantCreateOrConnectWithoutBusInput | RegistrantCreateOrConnectWithoutBusInput[]
    createMany?: RegistrantCreateManyBusInputEnvelope
    connect?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
  }

  export type ArmadaUpdateOneRequiredWithoutBusesNestedInput = {
    create?: XOR<ArmadaCreateWithoutBusesInput, ArmadaUncheckedCreateWithoutBusesInput>
    connectOrCreate?: ArmadaCreateOrConnectWithoutBusesInput
    upsert?: ArmadaUpsertWithoutBusesInput
    connect?: ArmadaWhereUniqueInput
    update?: XOR<XOR<ArmadaUpdateToOneWithWhereWithoutBusesInput, ArmadaUpdateWithoutBusesInput>, ArmadaUncheckedUpdateWithoutBusesInput>
  }

  export type DestinationUpdateOneRequiredWithoutBusesNestedInput = {
    create?: XOR<DestinationCreateWithoutBusesInput, DestinationUncheckedCreateWithoutBusesInput>
    connectOrCreate?: DestinationCreateOrConnectWithoutBusesInput
    upsert?: DestinationUpsertWithoutBusesInput
    connect?: DestinationWhereUniqueInput
    update?: XOR<XOR<DestinationUpdateToOneWithWhereWithoutBusesInput, DestinationUpdateWithoutBusesInput>, DestinationUncheckedUpdateWithoutBusesInput>
  }

  export type RegistrantUpdateManyWithoutBusNestedInput = {
    create?: XOR<RegistrantCreateWithoutBusInput, RegistrantUncheckedCreateWithoutBusInput> | RegistrantCreateWithoutBusInput[] | RegistrantUncheckedCreateWithoutBusInput[]
    connectOrCreate?: RegistrantCreateOrConnectWithoutBusInput | RegistrantCreateOrConnectWithoutBusInput[]
    upsert?: RegistrantUpsertWithWhereUniqueWithoutBusInput | RegistrantUpsertWithWhereUniqueWithoutBusInput[]
    createMany?: RegistrantCreateManyBusInputEnvelope
    set?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
    disconnect?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
    delete?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
    connect?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
    update?: RegistrantUpdateWithWhereUniqueWithoutBusInput | RegistrantUpdateWithWhereUniqueWithoutBusInput[]
    updateMany?: RegistrantUpdateManyWithWhereWithoutBusInput | RegistrantUpdateManyWithWhereWithoutBusInput[]
    deleteMany?: RegistrantScalarWhereInput | RegistrantScalarWhereInput[]
  }

  export type RegistrantUncheckedUpdateManyWithoutBusNestedInput = {
    create?: XOR<RegistrantCreateWithoutBusInput, RegistrantUncheckedCreateWithoutBusInput> | RegistrantCreateWithoutBusInput[] | RegistrantUncheckedCreateWithoutBusInput[]
    connectOrCreate?: RegistrantCreateOrConnectWithoutBusInput | RegistrantCreateOrConnectWithoutBusInput[]
    upsert?: RegistrantUpsertWithWhereUniqueWithoutBusInput | RegistrantUpsertWithWhereUniqueWithoutBusInput[]
    createMany?: RegistrantCreateManyBusInputEnvelope
    set?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
    disconnect?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
    delete?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
    connect?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
    update?: RegistrantUpdateWithWhereUniqueWithoutBusInput | RegistrantUpdateWithWhereUniqueWithoutBusInput[]
    updateMany?: RegistrantUpdateManyWithWhereWithoutBusInput | RegistrantUpdateManyWithWhereWithoutBusInput[]
    deleteMany?: RegistrantScalarWhereInput | RegistrantScalarWhereInput[]
  }

  export type BusCreateNestedOneWithoutRegistrantsInput = {
    create?: XOR<BusCreateWithoutRegistrantsInput, BusUncheckedCreateWithoutRegistrantsInput>
    connectOrCreate?: BusCreateOrConnectWithoutRegistrantsInput
    connect?: BusWhereUniqueInput
  }

  export type EventCreateNestedOneWithoutRegistrantsInput = {
    create?: XOR<EventCreateWithoutRegistrantsInput, EventUncheckedCreateWithoutRegistrantsInput>
    connectOrCreate?: EventCreateOrConnectWithoutRegistrantsInput
    connect?: EventWhereUniqueInput
  }

  export type BusUpdateOneWithoutRegistrantsNestedInput = {
    create?: XOR<BusCreateWithoutRegistrantsInput, BusUncheckedCreateWithoutRegistrantsInput>
    connectOrCreate?: BusCreateOrConnectWithoutRegistrantsInput
    upsert?: BusUpsertWithoutRegistrantsInput
    disconnect?: BusWhereInput | boolean
    delete?: BusWhereInput | boolean
    connect?: BusWhereUniqueInput
    update?: XOR<XOR<BusUpdateToOneWithWhereWithoutRegistrantsInput, BusUpdateWithoutRegistrantsInput>, BusUncheckedUpdateWithoutRegistrantsInput>
  }

  export type EventUpdateOneRequiredWithoutRegistrantsNestedInput = {
    create?: XOR<EventCreateWithoutRegistrantsInput, EventUncheckedCreateWithoutRegistrantsInput>
    connectOrCreate?: EventCreateOrConnectWithoutRegistrantsInput
    upsert?: EventUpsertWithoutRegistrantsInput
    connect?: EventWhereUniqueInput
    update?: XOR<XOR<EventUpdateToOneWithWhereWithoutRegistrantsInput, EventUpdateWithoutRegistrantsInput>, EventUncheckedUpdateWithoutRegistrantsInput>
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type DestinationCreateWithoutEventInput = {
    name: string
    quota: number
    isOpen?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    armadas?: ArmadaCreateNestedManyWithoutDestinationInput
    buses?: BusCreateNestedManyWithoutDestinationInput
  }

  export type DestinationUncheckedCreateWithoutEventInput = {
    id?: number
    name: string
    quota: number
    isOpen?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    armadas?: ArmadaUncheckedCreateNestedManyWithoutDestinationInput
    buses?: BusUncheckedCreateNestedManyWithoutDestinationInput
  }

  export type DestinationCreateOrConnectWithoutEventInput = {
    where: DestinationWhereUniqueInput
    create: XOR<DestinationCreateWithoutEventInput, DestinationUncheckedCreateWithoutEventInput>
  }

  export type DestinationCreateManyEventInputEnvelope = {
    data: DestinationCreateManyEventInput | DestinationCreateManyEventInput[]
    skipDuplicates?: boolean
  }

  export type RegistrantCreateWithoutEventInput = {
    id?: string
    nik: string
    nama: string
    phone: string
    email?: string | null
    asal?: string | null
    tujuan: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    ktpUrl?: string | null
    bookingCode?: string | null
    alamat_saat_ini?: string | null
    hubungan?: string | null
    parentId?: string | null
    tanggal_lahir?: Date | string | null
    tempat_lahir?: string | null
    seatNumber?: string | null
    ticketCode?: string | null
    jenisKelamin?: string | null
    rejectionReason?: string | null
    bus?: BusCreateNestedOneWithoutRegistrantsInput
  }

  export type RegistrantUncheckedCreateWithoutEventInput = {
    id?: string
    nik: string
    nama: string
    phone: string
    email?: string | null
    asal?: string | null
    tujuan: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    ktpUrl?: string | null
    busId?: number | null
    bookingCode?: string | null
    alamat_saat_ini?: string | null
    hubungan?: string | null
    parentId?: string | null
    tanggal_lahir?: Date | string | null
    tempat_lahir?: string | null
    seatNumber?: string | null
    ticketCode?: string | null
    jenisKelamin?: string | null
    rejectionReason?: string | null
  }

  export type RegistrantCreateOrConnectWithoutEventInput = {
    where: RegistrantWhereUniqueInput
    create: XOR<RegistrantCreateWithoutEventInput, RegistrantUncheckedCreateWithoutEventInput>
  }

  export type RegistrantCreateManyEventInputEnvelope = {
    data: RegistrantCreateManyEventInput | RegistrantCreateManyEventInput[]
    skipDuplicates?: boolean
  }

  export type DestinationUpsertWithWhereUniqueWithoutEventInput = {
    where: DestinationWhereUniqueInput
    update: XOR<DestinationUpdateWithoutEventInput, DestinationUncheckedUpdateWithoutEventInput>
    create: XOR<DestinationCreateWithoutEventInput, DestinationUncheckedCreateWithoutEventInput>
  }

  export type DestinationUpdateWithWhereUniqueWithoutEventInput = {
    where: DestinationWhereUniqueInput
    data: XOR<DestinationUpdateWithoutEventInput, DestinationUncheckedUpdateWithoutEventInput>
  }

  export type DestinationUpdateManyWithWhereWithoutEventInput = {
    where: DestinationScalarWhereInput
    data: XOR<DestinationUpdateManyMutationInput, DestinationUncheckedUpdateManyWithoutEventInput>
  }

  export type DestinationScalarWhereInput = {
    AND?: DestinationScalarWhereInput | DestinationScalarWhereInput[]
    OR?: DestinationScalarWhereInput[]
    NOT?: DestinationScalarWhereInput | DestinationScalarWhereInput[]
    id?: IntFilter<"Destination"> | number
    name?: StringFilter<"Destination"> | string
    quota?: IntFilter<"Destination"> | number
    isOpen?: BoolFilter<"Destination"> | boolean
    eventId?: IntFilter<"Destination"> | number
    createdAt?: DateTimeFilter<"Destination"> | Date | string
    updatedAt?: DateTimeFilter<"Destination"> | Date | string
  }

  export type RegistrantUpsertWithWhereUniqueWithoutEventInput = {
    where: RegistrantWhereUniqueInput
    update: XOR<RegistrantUpdateWithoutEventInput, RegistrantUncheckedUpdateWithoutEventInput>
    create: XOR<RegistrantCreateWithoutEventInput, RegistrantUncheckedCreateWithoutEventInput>
  }

  export type RegistrantUpdateWithWhereUniqueWithoutEventInput = {
    where: RegistrantWhereUniqueInput
    data: XOR<RegistrantUpdateWithoutEventInput, RegistrantUncheckedUpdateWithoutEventInput>
  }

  export type RegistrantUpdateManyWithWhereWithoutEventInput = {
    where: RegistrantScalarWhereInput
    data: XOR<RegistrantUpdateManyMutationInput, RegistrantUncheckedUpdateManyWithoutEventInput>
  }

  export type RegistrantScalarWhereInput = {
    AND?: RegistrantScalarWhereInput | RegistrantScalarWhereInput[]
    OR?: RegistrantScalarWhereInput[]
    NOT?: RegistrantScalarWhereInput | RegistrantScalarWhereInput[]
    id?: StringFilter<"Registrant"> | string
    nik?: StringFilter<"Registrant"> | string
    eventId?: IntFilter<"Registrant"> | number
    nama?: StringFilter<"Registrant"> | string
    phone?: StringFilter<"Registrant"> | string
    email?: StringNullableFilter<"Registrant"> | string | null
    asal?: StringNullableFilter<"Registrant"> | string | null
    tujuan?: StringFilter<"Registrant"> | string
    status?: StringFilter<"Registrant"> | string
    createdAt?: DateTimeFilter<"Registrant"> | Date | string
    updatedAt?: DateTimeFilter<"Registrant"> | Date | string
    ktpUrl?: StringNullableFilter<"Registrant"> | string | null
    busId?: IntNullableFilter<"Registrant"> | number | null
    bookingCode?: StringNullableFilter<"Registrant"> | string | null
    alamat_saat_ini?: StringNullableFilter<"Registrant"> | string | null
    hubungan?: StringNullableFilter<"Registrant"> | string | null
    parentId?: StringNullableFilter<"Registrant"> | string | null
    tanggal_lahir?: DateTimeNullableFilter<"Registrant"> | Date | string | null
    tempat_lahir?: StringNullableFilter<"Registrant"> | string | null
    seatNumber?: StringNullableFilter<"Registrant"> | string | null
    ticketCode?: StringNullableFilter<"Registrant"> | string | null
    jenisKelamin?: StringNullableFilter<"Registrant"> | string | null
    rejectionReason?: StringNullableFilter<"Registrant"> | string | null
  }

  export type ArmadaCreateWithoutDestinationInput = {
    name: string
    address?: string | null
    phone?: string | null
    terminal?: string | null
    status?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    buses?: BusCreateNestedManyWithoutArmadaInput
  }

  export type ArmadaUncheckedCreateWithoutDestinationInput = {
    id?: number
    name: string
    address?: string | null
    phone?: string | null
    terminal?: string | null
    status?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    buses?: BusUncheckedCreateNestedManyWithoutArmadaInput
  }

  export type ArmadaCreateOrConnectWithoutDestinationInput = {
    where: ArmadaWhereUniqueInput
    create: XOR<ArmadaCreateWithoutDestinationInput, ArmadaUncheckedCreateWithoutDestinationInput>
  }

  export type ArmadaCreateManyDestinationInputEnvelope = {
    data: ArmadaCreateManyDestinationInput | ArmadaCreateManyDestinationInput[]
    skipDuplicates?: boolean
  }

  export type BusCreateWithoutDestinationInput = {
    name: string
    nopol: string
    seats: number
    createdAt?: Date | string
    updatedAt?: Date | string
    status?: string
    armada: ArmadaCreateNestedOneWithoutBusesInput
    registrants?: RegistrantCreateNestedManyWithoutBusInput
  }

  export type BusUncheckedCreateWithoutDestinationInput = {
    id?: number
    name: string
    nopol: string
    seats: number
    createdAt?: Date | string
    updatedAt?: Date | string
    armadaId: number
    status?: string
    registrants?: RegistrantUncheckedCreateNestedManyWithoutBusInput
  }

  export type BusCreateOrConnectWithoutDestinationInput = {
    where: BusWhereUniqueInput
    create: XOR<BusCreateWithoutDestinationInput, BusUncheckedCreateWithoutDestinationInput>
  }

  export type BusCreateManyDestinationInputEnvelope = {
    data: BusCreateManyDestinationInput | BusCreateManyDestinationInput[]
    skipDuplicates?: boolean
  }

  export type EventCreateWithoutDestinationsInput = {
    name: string
    startDate: Date | string
    endDate: Date | string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    cancellationDeadline?: Date | string | null
    departureDate?: Date | string | null
    registrants?: RegistrantCreateNestedManyWithoutEventInput
  }

  export type EventUncheckedCreateWithoutDestinationsInput = {
    id?: number
    name: string
    startDate: Date | string
    endDate: Date | string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    cancellationDeadline?: Date | string | null
    departureDate?: Date | string | null
    registrants?: RegistrantUncheckedCreateNestedManyWithoutEventInput
  }

  export type EventCreateOrConnectWithoutDestinationsInput = {
    where: EventWhereUniqueInput
    create: XOR<EventCreateWithoutDestinationsInput, EventUncheckedCreateWithoutDestinationsInput>
  }

  export type ArmadaUpsertWithWhereUniqueWithoutDestinationInput = {
    where: ArmadaWhereUniqueInput
    update: XOR<ArmadaUpdateWithoutDestinationInput, ArmadaUncheckedUpdateWithoutDestinationInput>
    create: XOR<ArmadaCreateWithoutDestinationInput, ArmadaUncheckedCreateWithoutDestinationInput>
  }

  export type ArmadaUpdateWithWhereUniqueWithoutDestinationInput = {
    where: ArmadaWhereUniqueInput
    data: XOR<ArmadaUpdateWithoutDestinationInput, ArmadaUncheckedUpdateWithoutDestinationInput>
  }

  export type ArmadaUpdateManyWithWhereWithoutDestinationInput = {
    where: ArmadaScalarWhereInput
    data: XOR<ArmadaUpdateManyMutationInput, ArmadaUncheckedUpdateManyWithoutDestinationInput>
  }

  export type ArmadaScalarWhereInput = {
    AND?: ArmadaScalarWhereInput | ArmadaScalarWhereInput[]
    OR?: ArmadaScalarWhereInput[]
    NOT?: ArmadaScalarWhereInput | ArmadaScalarWhereInput[]
    id?: IntFilter<"Armada"> | number
    name?: StringFilter<"Armada"> | string
    address?: StringNullableFilter<"Armada"> | string | null
    phone?: StringNullableFilter<"Armada"> | string | null
    terminal?: StringNullableFilter<"Armada"> | string | null
    status?: BoolFilter<"Armada"> | boolean
    destinationId?: IntFilter<"Armada"> | number
    createdAt?: DateTimeFilter<"Armada"> | Date | string
    updatedAt?: DateTimeFilter<"Armada"> | Date | string
  }

  export type BusUpsertWithWhereUniqueWithoutDestinationInput = {
    where: BusWhereUniqueInput
    update: XOR<BusUpdateWithoutDestinationInput, BusUncheckedUpdateWithoutDestinationInput>
    create: XOR<BusCreateWithoutDestinationInput, BusUncheckedCreateWithoutDestinationInput>
  }

  export type BusUpdateWithWhereUniqueWithoutDestinationInput = {
    where: BusWhereUniqueInput
    data: XOR<BusUpdateWithoutDestinationInput, BusUncheckedUpdateWithoutDestinationInput>
  }

  export type BusUpdateManyWithWhereWithoutDestinationInput = {
    where: BusScalarWhereInput
    data: XOR<BusUpdateManyMutationInput, BusUncheckedUpdateManyWithoutDestinationInput>
  }

  export type BusScalarWhereInput = {
    AND?: BusScalarWhereInput | BusScalarWhereInput[]
    OR?: BusScalarWhereInput[]
    NOT?: BusScalarWhereInput | BusScalarWhereInput[]
    id?: IntFilter<"Bus"> | number
    name?: StringFilter<"Bus"> | string
    nopol?: StringFilter<"Bus"> | string
    seats?: IntFilter<"Bus"> | number
    destinationId?: IntFilter<"Bus"> | number
    createdAt?: DateTimeFilter<"Bus"> | Date | string
    updatedAt?: DateTimeFilter<"Bus"> | Date | string
    armadaId?: IntFilter<"Bus"> | number
    status?: StringFilter<"Bus"> | string
  }

  export type EventUpsertWithoutDestinationsInput = {
    update: XOR<EventUpdateWithoutDestinationsInput, EventUncheckedUpdateWithoutDestinationsInput>
    create: XOR<EventCreateWithoutDestinationsInput, EventUncheckedCreateWithoutDestinationsInput>
    where?: EventWhereInput
  }

  export type EventUpdateToOneWithWhereWithoutDestinationsInput = {
    where?: EventWhereInput
    data: XOR<EventUpdateWithoutDestinationsInput, EventUncheckedUpdateWithoutDestinationsInput>
  }

  export type EventUpdateWithoutDestinationsInput = {
    name?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cancellationDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    registrants?: RegistrantUpdateManyWithoutEventNestedInput
  }

  export type EventUncheckedUpdateWithoutDestinationsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cancellationDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    registrants?: RegistrantUncheckedUpdateManyWithoutEventNestedInput
  }

  export type DestinationCreateWithoutArmadasInput = {
    name: string
    quota: number
    isOpen?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    buses?: BusCreateNestedManyWithoutDestinationInput
    event: EventCreateNestedOneWithoutDestinationsInput
  }

  export type DestinationUncheckedCreateWithoutArmadasInput = {
    id?: number
    name: string
    quota: number
    isOpen?: boolean
    eventId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    buses?: BusUncheckedCreateNestedManyWithoutDestinationInput
  }

  export type DestinationCreateOrConnectWithoutArmadasInput = {
    where: DestinationWhereUniqueInput
    create: XOR<DestinationCreateWithoutArmadasInput, DestinationUncheckedCreateWithoutArmadasInput>
  }

  export type BusCreateWithoutArmadaInput = {
    name: string
    nopol: string
    seats: number
    createdAt?: Date | string
    updatedAt?: Date | string
    status?: string
    destination: DestinationCreateNestedOneWithoutBusesInput
    registrants?: RegistrantCreateNestedManyWithoutBusInput
  }

  export type BusUncheckedCreateWithoutArmadaInput = {
    id?: number
    name: string
    nopol: string
    seats: number
    destinationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    status?: string
    registrants?: RegistrantUncheckedCreateNestedManyWithoutBusInput
  }

  export type BusCreateOrConnectWithoutArmadaInput = {
    where: BusWhereUniqueInput
    create: XOR<BusCreateWithoutArmadaInput, BusUncheckedCreateWithoutArmadaInput>
  }

  export type BusCreateManyArmadaInputEnvelope = {
    data: BusCreateManyArmadaInput | BusCreateManyArmadaInput[]
    skipDuplicates?: boolean
  }

  export type DestinationUpsertWithoutArmadasInput = {
    update: XOR<DestinationUpdateWithoutArmadasInput, DestinationUncheckedUpdateWithoutArmadasInput>
    create: XOR<DestinationCreateWithoutArmadasInput, DestinationUncheckedCreateWithoutArmadasInput>
    where?: DestinationWhereInput
  }

  export type DestinationUpdateToOneWithWhereWithoutArmadasInput = {
    where?: DestinationWhereInput
    data: XOR<DestinationUpdateWithoutArmadasInput, DestinationUncheckedUpdateWithoutArmadasInput>
  }

  export type DestinationUpdateWithoutArmadasInput = {
    name?: StringFieldUpdateOperationsInput | string
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    buses?: BusUpdateManyWithoutDestinationNestedInput
    event?: EventUpdateOneRequiredWithoutDestinationsNestedInput
  }

  export type DestinationUncheckedUpdateWithoutArmadasInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    eventId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    buses?: BusUncheckedUpdateManyWithoutDestinationNestedInput
  }

  export type BusUpsertWithWhereUniqueWithoutArmadaInput = {
    where: BusWhereUniqueInput
    update: XOR<BusUpdateWithoutArmadaInput, BusUncheckedUpdateWithoutArmadaInput>
    create: XOR<BusCreateWithoutArmadaInput, BusUncheckedCreateWithoutArmadaInput>
  }

  export type BusUpdateWithWhereUniqueWithoutArmadaInput = {
    where: BusWhereUniqueInput
    data: XOR<BusUpdateWithoutArmadaInput, BusUncheckedUpdateWithoutArmadaInput>
  }

  export type BusUpdateManyWithWhereWithoutArmadaInput = {
    where: BusScalarWhereInput
    data: XOR<BusUpdateManyMutationInput, BusUncheckedUpdateManyWithoutArmadaInput>
  }

  export type ArmadaCreateWithoutBusesInput = {
    name: string
    address?: string | null
    phone?: string | null
    terminal?: string | null
    status?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    destination: DestinationCreateNestedOneWithoutArmadasInput
  }

  export type ArmadaUncheckedCreateWithoutBusesInput = {
    id?: number
    name: string
    address?: string | null
    phone?: string | null
    terminal?: string | null
    status?: boolean
    destinationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ArmadaCreateOrConnectWithoutBusesInput = {
    where: ArmadaWhereUniqueInput
    create: XOR<ArmadaCreateWithoutBusesInput, ArmadaUncheckedCreateWithoutBusesInput>
  }

  export type DestinationCreateWithoutBusesInput = {
    name: string
    quota: number
    isOpen?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    armadas?: ArmadaCreateNestedManyWithoutDestinationInput
    event: EventCreateNestedOneWithoutDestinationsInput
  }

  export type DestinationUncheckedCreateWithoutBusesInput = {
    id?: number
    name: string
    quota: number
    isOpen?: boolean
    eventId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    armadas?: ArmadaUncheckedCreateNestedManyWithoutDestinationInput
  }

  export type DestinationCreateOrConnectWithoutBusesInput = {
    where: DestinationWhereUniqueInput
    create: XOR<DestinationCreateWithoutBusesInput, DestinationUncheckedCreateWithoutBusesInput>
  }

  export type RegistrantCreateWithoutBusInput = {
    id?: string
    nik: string
    nama: string
    phone: string
    email?: string | null
    asal?: string | null
    tujuan: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    ktpUrl?: string | null
    bookingCode?: string | null
    alamat_saat_ini?: string | null
    hubungan?: string | null
    parentId?: string | null
    tanggal_lahir?: Date | string | null
    tempat_lahir?: string | null
    seatNumber?: string | null
    ticketCode?: string | null
    jenisKelamin?: string | null
    rejectionReason?: string | null
    event?: EventCreateNestedOneWithoutRegistrantsInput
  }

  export type RegistrantUncheckedCreateWithoutBusInput = {
    id?: string
    nik: string
    eventId?: number
    nama: string
    phone: string
    email?: string | null
    asal?: string | null
    tujuan: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    ktpUrl?: string | null
    bookingCode?: string | null
    alamat_saat_ini?: string | null
    hubungan?: string | null
    parentId?: string | null
    tanggal_lahir?: Date | string | null
    tempat_lahir?: string | null
    seatNumber?: string | null
    ticketCode?: string | null
    jenisKelamin?: string | null
    rejectionReason?: string | null
  }

  export type RegistrantCreateOrConnectWithoutBusInput = {
    where: RegistrantWhereUniqueInput
    create: XOR<RegistrantCreateWithoutBusInput, RegistrantUncheckedCreateWithoutBusInput>
  }

  export type RegistrantCreateManyBusInputEnvelope = {
    data: RegistrantCreateManyBusInput | RegistrantCreateManyBusInput[]
    skipDuplicates?: boolean
  }

  export type ArmadaUpsertWithoutBusesInput = {
    update: XOR<ArmadaUpdateWithoutBusesInput, ArmadaUncheckedUpdateWithoutBusesInput>
    create: XOR<ArmadaCreateWithoutBusesInput, ArmadaUncheckedCreateWithoutBusesInput>
    where?: ArmadaWhereInput
  }

  export type ArmadaUpdateToOneWithWhereWithoutBusesInput = {
    where?: ArmadaWhereInput
    data: XOR<ArmadaUpdateWithoutBusesInput, ArmadaUncheckedUpdateWithoutBusesInput>
  }

  export type ArmadaUpdateWithoutBusesInput = {
    name?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    terminal?: NullableStringFieldUpdateOperationsInput | string | null
    status?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    destination?: DestinationUpdateOneRequiredWithoutArmadasNestedInput
  }

  export type ArmadaUncheckedUpdateWithoutBusesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    terminal?: NullableStringFieldUpdateOperationsInput | string | null
    status?: BoolFieldUpdateOperationsInput | boolean
    destinationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DestinationUpsertWithoutBusesInput = {
    update: XOR<DestinationUpdateWithoutBusesInput, DestinationUncheckedUpdateWithoutBusesInput>
    create: XOR<DestinationCreateWithoutBusesInput, DestinationUncheckedCreateWithoutBusesInput>
    where?: DestinationWhereInput
  }

  export type DestinationUpdateToOneWithWhereWithoutBusesInput = {
    where?: DestinationWhereInput
    data: XOR<DestinationUpdateWithoutBusesInput, DestinationUncheckedUpdateWithoutBusesInput>
  }

  export type DestinationUpdateWithoutBusesInput = {
    name?: StringFieldUpdateOperationsInput | string
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    armadas?: ArmadaUpdateManyWithoutDestinationNestedInput
    event?: EventUpdateOneRequiredWithoutDestinationsNestedInput
  }

  export type DestinationUncheckedUpdateWithoutBusesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    eventId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    armadas?: ArmadaUncheckedUpdateManyWithoutDestinationNestedInput
  }

  export type RegistrantUpsertWithWhereUniqueWithoutBusInput = {
    where: RegistrantWhereUniqueInput
    update: XOR<RegistrantUpdateWithoutBusInput, RegistrantUncheckedUpdateWithoutBusInput>
    create: XOR<RegistrantCreateWithoutBusInput, RegistrantUncheckedCreateWithoutBusInput>
  }

  export type RegistrantUpdateWithWhereUniqueWithoutBusInput = {
    where: RegistrantWhereUniqueInput
    data: XOR<RegistrantUpdateWithoutBusInput, RegistrantUncheckedUpdateWithoutBusInput>
  }

  export type RegistrantUpdateManyWithWhereWithoutBusInput = {
    where: RegistrantScalarWhereInput
    data: XOR<RegistrantUpdateManyMutationInput, RegistrantUncheckedUpdateManyWithoutBusInput>
  }

  export type BusCreateWithoutRegistrantsInput = {
    name: string
    nopol: string
    seats: number
    createdAt?: Date | string
    updatedAt?: Date | string
    status?: string
    armada: ArmadaCreateNestedOneWithoutBusesInput
    destination: DestinationCreateNestedOneWithoutBusesInput
  }

  export type BusUncheckedCreateWithoutRegistrantsInput = {
    id?: number
    name: string
    nopol: string
    seats: number
    destinationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    armadaId: number
    status?: string
  }

  export type BusCreateOrConnectWithoutRegistrantsInput = {
    where: BusWhereUniqueInput
    create: XOR<BusCreateWithoutRegistrantsInput, BusUncheckedCreateWithoutRegistrantsInput>
  }

  export type EventCreateWithoutRegistrantsInput = {
    name: string
    startDate: Date | string
    endDate: Date | string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    cancellationDeadline?: Date | string | null
    departureDate?: Date | string | null
    destinations?: DestinationCreateNestedManyWithoutEventInput
  }

  export type EventUncheckedCreateWithoutRegistrantsInput = {
    id?: number
    name: string
    startDate: Date | string
    endDate: Date | string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    cancellationDeadline?: Date | string | null
    departureDate?: Date | string | null
    destinations?: DestinationUncheckedCreateNestedManyWithoutEventInput
  }

  export type EventCreateOrConnectWithoutRegistrantsInput = {
    where: EventWhereUniqueInput
    create: XOR<EventCreateWithoutRegistrantsInput, EventUncheckedCreateWithoutRegistrantsInput>
  }

  export type BusUpsertWithoutRegistrantsInput = {
    update: XOR<BusUpdateWithoutRegistrantsInput, BusUncheckedUpdateWithoutRegistrantsInput>
    create: XOR<BusCreateWithoutRegistrantsInput, BusUncheckedCreateWithoutRegistrantsInput>
    where?: BusWhereInput
  }

  export type BusUpdateToOneWithWhereWithoutRegistrantsInput = {
    where?: BusWhereInput
    data: XOR<BusUpdateWithoutRegistrantsInput, BusUncheckedUpdateWithoutRegistrantsInput>
  }

  export type BusUpdateWithoutRegistrantsInput = {
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    armada?: ArmadaUpdateOneRequiredWithoutBusesNestedInput
    destination?: DestinationUpdateOneRequiredWithoutBusesNestedInput
  }

  export type BusUncheckedUpdateWithoutRegistrantsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    armadaId?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
  }

  export type EventUpsertWithoutRegistrantsInput = {
    update: XOR<EventUpdateWithoutRegistrantsInput, EventUncheckedUpdateWithoutRegistrantsInput>
    create: XOR<EventCreateWithoutRegistrantsInput, EventUncheckedCreateWithoutRegistrantsInput>
    where?: EventWhereInput
  }

  export type EventUpdateToOneWithWhereWithoutRegistrantsInput = {
    where?: EventWhereInput
    data: XOR<EventUpdateWithoutRegistrantsInput, EventUncheckedUpdateWithoutRegistrantsInput>
  }

  export type EventUpdateWithoutRegistrantsInput = {
    name?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cancellationDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    destinations?: DestinationUpdateManyWithoutEventNestedInput
  }

  export type EventUncheckedUpdateWithoutRegistrantsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cancellationDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    destinations?: DestinationUncheckedUpdateManyWithoutEventNestedInput
  }

  export type DestinationCreateManyEventInput = {
    id?: number
    name: string
    quota: number
    isOpen?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RegistrantCreateManyEventInput = {
    id?: string
    nik: string
    nama: string
    phone: string
    email?: string | null
    asal?: string | null
    tujuan: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    ktpUrl?: string | null
    busId?: number | null
    bookingCode?: string | null
    alamat_saat_ini?: string | null
    hubungan?: string | null
    parentId?: string | null
    tanggal_lahir?: Date | string | null
    tempat_lahir?: string | null
    seatNumber?: string | null
    ticketCode?: string | null
    jenisKelamin?: string | null
    rejectionReason?: string | null
  }

  export type DestinationUpdateWithoutEventInput = {
    name?: StringFieldUpdateOperationsInput | string
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    armadas?: ArmadaUpdateManyWithoutDestinationNestedInput
    buses?: BusUpdateManyWithoutDestinationNestedInput
  }

  export type DestinationUncheckedUpdateWithoutEventInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    armadas?: ArmadaUncheckedUpdateManyWithoutDestinationNestedInput
    buses?: BusUncheckedUpdateManyWithoutDestinationNestedInput
  }

  export type DestinationUncheckedUpdateManyWithoutEventInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RegistrantUpdateWithoutEventInput = {
    id?: StringFieldUpdateOperationsInput | string
    nik?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    asal?: NullableStringFieldUpdateOperationsInput | string | null
    tujuan?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ktpUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bookingCode?: NullableStringFieldUpdateOperationsInput | string | null
    alamat_saat_ini?: NullableStringFieldUpdateOperationsInput | string | null
    hubungan?: NullableStringFieldUpdateOperationsInput | string | null
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    tanggal_lahir?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tempat_lahir?: NullableStringFieldUpdateOperationsInput | string | null
    seatNumber?: NullableStringFieldUpdateOperationsInput | string | null
    ticketCode?: NullableStringFieldUpdateOperationsInput | string | null
    jenisKelamin?: NullableStringFieldUpdateOperationsInput | string | null
    rejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    bus?: BusUpdateOneWithoutRegistrantsNestedInput
  }

  export type RegistrantUncheckedUpdateWithoutEventInput = {
    id?: StringFieldUpdateOperationsInput | string
    nik?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    asal?: NullableStringFieldUpdateOperationsInput | string | null
    tujuan?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ktpUrl?: NullableStringFieldUpdateOperationsInput | string | null
    busId?: NullableIntFieldUpdateOperationsInput | number | null
    bookingCode?: NullableStringFieldUpdateOperationsInput | string | null
    alamat_saat_ini?: NullableStringFieldUpdateOperationsInput | string | null
    hubungan?: NullableStringFieldUpdateOperationsInput | string | null
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    tanggal_lahir?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tempat_lahir?: NullableStringFieldUpdateOperationsInput | string | null
    seatNumber?: NullableStringFieldUpdateOperationsInput | string | null
    ticketCode?: NullableStringFieldUpdateOperationsInput | string | null
    jenisKelamin?: NullableStringFieldUpdateOperationsInput | string | null
    rejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RegistrantUncheckedUpdateManyWithoutEventInput = {
    id?: StringFieldUpdateOperationsInput | string
    nik?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    asal?: NullableStringFieldUpdateOperationsInput | string | null
    tujuan?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ktpUrl?: NullableStringFieldUpdateOperationsInput | string | null
    busId?: NullableIntFieldUpdateOperationsInput | number | null
    bookingCode?: NullableStringFieldUpdateOperationsInput | string | null
    alamat_saat_ini?: NullableStringFieldUpdateOperationsInput | string | null
    hubungan?: NullableStringFieldUpdateOperationsInput | string | null
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    tanggal_lahir?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tempat_lahir?: NullableStringFieldUpdateOperationsInput | string | null
    seatNumber?: NullableStringFieldUpdateOperationsInput | string | null
    ticketCode?: NullableStringFieldUpdateOperationsInput | string | null
    jenisKelamin?: NullableStringFieldUpdateOperationsInput | string | null
    rejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ArmadaCreateManyDestinationInput = {
    id?: number
    name: string
    address?: string | null
    phone?: string | null
    terminal?: string | null
    status?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BusCreateManyDestinationInput = {
    id?: number
    name: string
    nopol: string
    seats: number
    createdAt?: Date | string
    updatedAt?: Date | string
    armadaId: number
    status?: string
  }

  export type ArmadaUpdateWithoutDestinationInput = {
    name?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    terminal?: NullableStringFieldUpdateOperationsInput | string | null
    status?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    buses?: BusUpdateManyWithoutArmadaNestedInput
  }

  export type ArmadaUncheckedUpdateWithoutDestinationInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    terminal?: NullableStringFieldUpdateOperationsInput | string | null
    status?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    buses?: BusUncheckedUpdateManyWithoutArmadaNestedInput
  }

  export type ArmadaUncheckedUpdateManyWithoutDestinationInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    terminal?: NullableStringFieldUpdateOperationsInput | string | null
    status?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BusUpdateWithoutDestinationInput = {
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    armada?: ArmadaUpdateOneRequiredWithoutBusesNestedInput
    registrants?: RegistrantUpdateManyWithoutBusNestedInput
  }

  export type BusUncheckedUpdateWithoutDestinationInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    armadaId?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    registrants?: RegistrantUncheckedUpdateManyWithoutBusNestedInput
  }

  export type BusUncheckedUpdateManyWithoutDestinationInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    armadaId?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
  }

  export type BusCreateManyArmadaInput = {
    id?: number
    name: string
    nopol: string
    seats: number
    destinationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    status?: string
  }

  export type BusUpdateWithoutArmadaInput = {
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    destination?: DestinationUpdateOneRequiredWithoutBusesNestedInput
    registrants?: RegistrantUpdateManyWithoutBusNestedInput
  }

  export type BusUncheckedUpdateWithoutArmadaInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    registrants?: RegistrantUncheckedUpdateManyWithoutBusNestedInput
  }

  export type BusUncheckedUpdateManyWithoutArmadaInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type RegistrantCreateManyBusInput = {
    id?: string
    nik: string
    eventId?: number
    nama: string
    phone: string
    email?: string | null
    asal?: string | null
    tujuan: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    ktpUrl?: string | null
    bookingCode?: string | null
    alamat_saat_ini?: string | null
    hubungan?: string | null
    parentId?: string | null
    tanggal_lahir?: Date | string | null
    tempat_lahir?: string | null
    seatNumber?: string | null
    ticketCode?: string | null
    jenisKelamin?: string | null
    rejectionReason?: string | null
  }

  export type RegistrantUpdateWithoutBusInput = {
    id?: StringFieldUpdateOperationsInput | string
    nik?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    asal?: NullableStringFieldUpdateOperationsInput | string | null
    tujuan?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ktpUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bookingCode?: NullableStringFieldUpdateOperationsInput | string | null
    alamat_saat_ini?: NullableStringFieldUpdateOperationsInput | string | null
    hubungan?: NullableStringFieldUpdateOperationsInput | string | null
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    tanggal_lahir?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tempat_lahir?: NullableStringFieldUpdateOperationsInput | string | null
    seatNumber?: NullableStringFieldUpdateOperationsInput | string | null
    ticketCode?: NullableStringFieldUpdateOperationsInput | string | null
    jenisKelamin?: NullableStringFieldUpdateOperationsInput | string | null
    rejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
    event?: EventUpdateOneRequiredWithoutRegistrantsNestedInput
  }

  export type RegistrantUncheckedUpdateWithoutBusInput = {
    id?: StringFieldUpdateOperationsInput | string
    nik?: StringFieldUpdateOperationsInput | string
    eventId?: IntFieldUpdateOperationsInput | number
    nama?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    asal?: NullableStringFieldUpdateOperationsInput | string | null
    tujuan?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ktpUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bookingCode?: NullableStringFieldUpdateOperationsInput | string | null
    alamat_saat_ini?: NullableStringFieldUpdateOperationsInput | string | null
    hubungan?: NullableStringFieldUpdateOperationsInput | string | null
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    tanggal_lahir?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tempat_lahir?: NullableStringFieldUpdateOperationsInput | string | null
    seatNumber?: NullableStringFieldUpdateOperationsInput | string | null
    ticketCode?: NullableStringFieldUpdateOperationsInput | string | null
    jenisKelamin?: NullableStringFieldUpdateOperationsInput | string | null
    rejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RegistrantUncheckedUpdateManyWithoutBusInput = {
    id?: StringFieldUpdateOperationsInput | string
    nik?: StringFieldUpdateOperationsInput | string
    eventId?: IntFieldUpdateOperationsInput | number
    nama?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    asal?: NullableStringFieldUpdateOperationsInput | string | null
    tujuan?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ktpUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bookingCode?: NullableStringFieldUpdateOperationsInput | string | null
    alamat_saat_ini?: NullableStringFieldUpdateOperationsInput | string | null
    hubungan?: NullableStringFieldUpdateOperationsInput | string | null
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    tanggal_lahir?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tempat_lahir?: NullableStringFieldUpdateOperationsInput | string | null
    seatNumber?: NullableStringFieldUpdateOperationsInput | string | null
    ticketCode?: NullableStringFieldUpdateOperationsInput | string | null
    jenisKelamin?: NullableStringFieldUpdateOperationsInput | string | null
    rejectionReason?: NullableStringFieldUpdateOperationsInput | string | null
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}