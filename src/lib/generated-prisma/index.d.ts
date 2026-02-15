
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
 * Model Bus
 * 
 */
export type Bus = $Result.DefaultSelection<Prisma.$BusPayload>
/**
 * Model Armada
 * 
 */
export type Armada = $Result.DefaultSelection<Prisma.$ArmadaPayload>
/**
 * Model TransportGroup
 * 
 */
export type TransportGroup = $Result.DefaultSelection<Prisma.$TransportGroupPayload>
/**
 * Model Route
 * 
 */
export type Route = $Result.DefaultSelection<Prisma.$RoutePayload>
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
 * Model BookingSegment
 * 
 */
export type BookingSegment = $Result.DefaultSelection<Prisma.$BookingSegmentPayload>
/**
 * Model WaitingList
 * 
 */
export type WaitingList = $Result.DefaultSelection<Prisma.$WaitingListPayload>
/**
 * Model TripLine
 * 
 */
export type TripLine = $Result.DefaultSelection<Prisma.$TripLinePayload>
/**
 * Model TripLineStop
 * 
 */
export type TripLineStop = $Result.DefaultSelection<Prisma.$TripLineStopPayload>
/**
 * Model RouteTripLine
 * 
 */
export type RouteTripLine = $Result.DefaultSelection<Prisma.$RouteTripLinePayload>

/**
 * Enums
 */
export namespace $Enums {
  export const BookingType: {
  FULL_TRIP: 'FULL_TRIP',
  PARTIAL_TRIP: 'PARTIAL_TRIP',
  WAITING_LIST: 'WAITING_LIST'
};

export type BookingType = (typeof BookingType)[keyof typeof BookingType]


export const BookingStatus: {
  Pending: 'Pending',
  Approved: 'Approved',
  Rejected: 'Rejected',
  Reserved: 'Reserved',
  Cancelled: 'Cancelled',
  Waiting: 'Waiting'
};

export type BookingStatus = (typeof BookingStatus)[keyof typeof BookingStatus]

}

export type BookingType = $Enums.BookingType

export const BookingType: typeof $Enums.BookingType

export type BookingStatus = $Enums.BookingStatus

export const BookingStatus: typeof $Enums.BookingStatus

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
   * `prisma.bus`: Exposes CRUD operations for the **Bus** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Buses
    * const buses = await prisma.bus.findMany()
    * ```
    */
  get bus(): Prisma.BusDelegate<ExtArgs, ClientOptions>;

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
   * `prisma.transportGroup`: Exposes CRUD operations for the **TransportGroup** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TransportGroups
    * const transportGroups = await prisma.transportGroup.findMany()
    * ```
    */
  get transportGroup(): Prisma.TransportGroupDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.route`: Exposes CRUD operations for the **Route** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Routes
    * const routes = await prisma.route.findMany()
    * ```
    */
  get route(): Prisma.RouteDelegate<ExtArgs, ClientOptions>;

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

  /**
   * `prisma.bookingSegment`: Exposes CRUD operations for the **BookingSegment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BookingSegments
    * const bookingSegments = await prisma.bookingSegment.findMany()
    * ```
    */
  get bookingSegment(): Prisma.BookingSegmentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.waitingList`: Exposes CRUD operations for the **WaitingList** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WaitingLists
    * const waitingLists = await prisma.waitingList.findMany()
    * ```
    */
  get waitingList(): Prisma.WaitingListDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.tripLine`: Exposes CRUD operations for the **TripLine** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TripLines
    * const tripLines = await prisma.tripLine.findMany()
    * ```
    */
  get tripLine(): Prisma.TripLineDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.tripLineStop`: Exposes CRUD operations for the **TripLineStop** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TripLineStops
    * const tripLineStops = await prisma.tripLineStop.findMany()
    * ```
    */
  get tripLineStop(): Prisma.TripLineStopDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.routeTripLine`: Exposes CRUD operations for the **RouteTripLine** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RouteTripLines
    * const routeTripLines = await prisma.routeTripLine.findMany()
    * ```
    */
  get routeTripLine(): Prisma.RouteTripLineDelegate<ExtArgs, ClientOptions>;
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
    Bus: 'Bus',
    Armada: 'Armada',
    TransportGroup: 'TransportGroup',
    Route: 'Route',
    AppConfig: 'AppConfig',
    Registrant: 'Registrant',
    BookingSegment: 'BookingSegment',
    WaitingList: 'WaitingList',
    TripLine: 'TripLine',
    TripLineStop: 'TripLineStop',
    RouteTripLine: 'RouteTripLine'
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
      modelProps: "event" | "destination" | "bus" | "armada" | "transportGroup" | "route" | "appConfig" | "registrant" | "bookingSegment" | "waitingList" | "tripLine" | "tripLineStop" | "routeTripLine"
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
      TransportGroup: {
        payload: Prisma.$TransportGroupPayload<ExtArgs>
        fields: Prisma.TransportGroupFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TransportGroupFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransportGroupPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TransportGroupFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransportGroupPayload>
          }
          findFirst: {
            args: Prisma.TransportGroupFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransportGroupPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TransportGroupFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransportGroupPayload>
          }
          findMany: {
            args: Prisma.TransportGroupFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransportGroupPayload>[]
          }
          create: {
            args: Prisma.TransportGroupCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransportGroupPayload>
          }
          createMany: {
            args: Prisma.TransportGroupCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TransportGroupCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransportGroupPayload>[]
          }
          delete: {
            args: Prisma.TransportGroupDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransportGroupPayload>
          }
          update: {
            args: Prisma.TransportGroupUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransportGroupPayload>
          }
          deleteMany: {
            args: Prisma.TransportGroupDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TransportGroupUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TransportGroupUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransportGroupPayload>[]
          }
          upsert: {
            args: Prisma.TransportGroupUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransportGroupPayload>
          }
          aggregate: {
            args: Prisma.TransportGroupAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTransportGroup>
          }
          groupBy: {
            args: Prisma.TransportGroupGroupByArgs<ExtArgs>
            result: $Utils.Optional<TransportGroupGroupByOutputType>[]
          }
          count: {
            args: Prisma.TransportGroupCountArgs<ExtArgs>
            result: $Utils.Optional<TransportGroupCountAggregateOutputType> | number
          }
        }
      }
      Route: {
        payload: Prisma.$RoutePayload<ExtArgs>
        fields: Prisma.RouteFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RouteFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoutePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RouteFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoutePayload>
          }
          findFirst: {
            args: Prisma.RouteFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoutePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RouteFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoutePayload>
          }
          findMany: {
            args: Prisma.RouteFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoutePayload>[]
          }
          create: {
            args: Prisma.RouteCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoutePayload>
          }
          createMany: {
            args: Prisma.RouteCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RouteCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoutePayload>[]
          }
          delete: {
            args: Prisma.RouteDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoutePayload>
          }
          update: {
            args: Prisma.RouteUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoutePayload>
          }
          deleteMany: {
            args: Prisma.RouteDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RouteUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RouteUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoutePayload>[]
          }
          upsert: {
            args: Prisma.RouteUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoutePayload>
          }
          aggregate: {
            args: Prisma.RouteAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRoute>
          }
          groupBy: {
            args: Prisma.RouteGroupByArgs<ExtArgs>
            result: $Utils.Optional<RouteGroupByOutputType>[]
          }
          count: {
            args: Prisma.RouteCountArgs<ExtArgs>
            result: $Utils.Optional<RouteCountAggregateOutputType> | number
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
      BookingSegment: {
        payload: Prisma.$BookingSegmentPayload<ExtArgs>
        fields: Prisma.BookingSegmentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BookingSegmentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingSegmentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BookingSegmentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingSegmentPayload>
          }
          findFirst: {
            args: Prisma.BookingSegmentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingSegmentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BookingSegmentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingSegmentPayload>
          }
          findMany: {
            args: Prisma.BookingSegmentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingSegmentPayload>[]
          }
          create: {
            args: Prisma.BookingSegmentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingSegmentPayload>
          }
          createMany: {
            args: Prisma.BookingSegmentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BookingSegmentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingSegmentPayload>[]
          }
          delete: {
            args: Prisma.BookingSegmentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingSegmentPayload>
          }
          update: {
            args: Prisma.BookingSegmentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingSegmentPayload>
          }
          deleteMany: {
            args: Prisma.BookingSegmentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BookingSegmentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BookingSegmentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingSegmentPayload>[]
          }
          upsert: {
            args: Prisma.BookingSegmentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingSegmentPayload>
          }
          aggregate: {
            args: Prisma.BookingSegmentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBookingSegment>
          }
          groupBy: {
            args: Prisma.BookingSegmentGroupByArgs<ExtArgs>
            result: $Utils.Optional<BookingSegmentGroupByOutputType>[]
          }
          count: {
            args: Prisma.BookingSegmentCountArgs<ExtArgs>
            result: $Utils.Optional<BookingSegmentCountAggregateOutputType> | number
          }
        }
      }
      WaitingList: {
        payload: Prisma.$WaitingListPayload<ExtArgs>
        fields: Prisma.WaitingListFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WaitingListFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaitingListPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WaitingListFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaitingListPayload>
          }
          findFirst: {
            args: Prisma.WaitingListFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaitingListPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WaitingListFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaitingListPayload>
          }
          findMany: {
            args: Prisma.WaitingListFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaitingListPayload>[]
          }
          create: {
            args: Prisma.WaitingListCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaitingListPayload>
          }
          createMany: {
            args: Prisma.WaitingListCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WaitingListCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaitingListPayload>[]
          }
          delete: {
            args: Prisma.WaitingListDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaitingListPayload>
          }
          update: {
            args: Prisma.WaitingListUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaitingListPayload>
          }
          deleteMany: {
            args: Prisma.WaitingListDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WaitingListUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WaitingListUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaitingListPayload>[]
          }
          upsert: {
            args: Prisma.WaitingListUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaitingListPayload>
          }
          aggregate: {
            args: Prisma.WaitingListAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWaitingList>
          }
          groupBy: {
            args: Prisma.WaitingListGroupByArgs<ExtArgs>
            result: $Utils.Optional<WaitingListGroupByOutputType>[]
          }
          count: {
            args: Prisma.WaitingListCountArgs<ExtArgs>
            result: $Utils.Optional<WaitingListCountAggregateOutputType> | number
          }
        }
      }
      TripLine: {
        payload: Prisma.$TripLinePayload<ExtArgs>
        fields: Prisma.TripLineFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TripLineFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TripLinePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TripLineFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TripLinePayload>
          }
          findFirst: {
            args: Prisma.TripLineFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TripLinePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TripLineFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TripLinePayload>
          }
          findMany: {
            args: Prisma.TripLineFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TripLinePayload>[]
          }
          create: {
            args: Prisma.TripLineCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TripLinePayload>
          }
          createMany: {
            args: Prisma.TripLineCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TripLineCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TripLinePayload>[]
          }
          delete: {
            args: Prisma.TripLineDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TripLinePayload>
          }
          update: {
            args: Prisma.TripLineUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TripLinePayload>
          }
          deleteMany: {
            args: Prisma.TripLineDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TripLineUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TripLineUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TripLinePayload>[]
          }
          upsert: {
            args: Prisma.TripLineUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TripLinePayload>
          }
          aggregate: {
            args: Prisma.TripLineAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTripLine>
          }
          groupBy: {
            args: Prisma.TripLineGroupByArgs<ExtArgs>
            result: $Utils.Optional<TripLineGroupByOutputType>[]
          }
          count: {
            args: Prisma.TripLineCountArgs<ExtArgs>
            result: $Utils.Optional<TripLineCountAggregateOutputType> | number
          }
        }
      }
      TripLineStop: {
        payload: Prisma.$TripLineStopPayload<ExtArgs>
        fields: Prisma.TripLineStopFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TripLineStopFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TripLineStopPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TripLineStopFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TripLineStopPayload>
          }
          findFirst: {
            args: Prisma.TripLineStopFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TripLineStopPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TripLineStopFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TripLineStopPayload>
          }
          findMany: {
            args: Prisma.TripLineStopFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TripLineStopPayload>[]
          }
          create: {
            args: Prisma.TripLineStopCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TripLineStopPayload>
          }
          createMany: {
            args: Prisma.TripLineStopCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TripLineStopCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TripLineStopPayload>[]
          }
          delete: {
            args: Prisma.TripLineStopDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TripLineStopPayload>
          }
          update: {
            args: Prisma.TripLineStopUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TripLineStopPayload>
          }
          deleteMany: {
            args: Prisma.TripLineStopDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TripLineStopUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TripLineStopUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TripLineStopPayload>[]
          }
          upsert: {
            args: Prisma.TripLineStopUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TripLineStopPayload>
          }
          aggregate: {
            args: Prisma.TripLineStopAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTripLineStop>
          }
          groupBy: {
            args: Prisma.TripLineStopGroupByArgs<ExtArgs>
            result: $Utils.Optional<TripLineStopGroupByOutputType>[]
          }
          count: {
            args: Prisma.TripLineStopCountArgs<ExtArgs>
            result: $Utils.Optional<TripLineStopCountAggregateOutputType> | number
          }
        }
      }
      RouteTripLine: {
        payload: Prisma.$RouteTripLinePayload<ExtArgs>
        fields: Prisma.RouteTripLineFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RouteTripLineFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RouteTripLinePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RouteTripLineFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RouteTripLinePayload>
          }
          findFirst: {
            args: Prisma.RouteTripLineFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RouteTripLinePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RouteTripLineFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RouteTripLinePayload>
          }
          findMany: {
            args: Prisma.RouteTripLineFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RouteTripLinePayload>[]
          }
          create: {
            args: Prisma.RouteTripLineCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RouteTripLinePayload>
          }
          createMany: {
            args: Prisma.RouteTripLineCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RouteTripLineCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RouteTripLinePayload>[]
          }
          delete: {
            args: Prisma.RouteTripLineDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RouteTripLinePayload>
          }
          update: {
            args: Prisma.RouteTripLineUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RouteTripLinePayload>
          }
          deleteMany: {
            args: Prisma.RouteTripLineDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RouteTripLineUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RouteTripLineUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RouteTripLinePayload>[]
          }
          upsert: {
            args: Prisma.RouteTripLineUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RouteTripLinePayload>
          }
          aggregate: {
            args: Prisma.RouteTripLineAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRouteTripLine>
          }
          groupBy: {
            args: Prisma.RouteTripLineGroupByArgs<ExtArgs>
            result: $Utils.Optional<RouteTripLineGroupByOutputType>[]
          }
          count: {
            args: Prisma.RouteTripLineCountArgs<ExtArgs>
            result: $Utils.Optional<RouteTripLineCountAggregateOutputType> | number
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
    bus?: BusOmit
    armada?: ArmadaOmit
    transportGroup?: TransportGroupOmit
    route?: RouteOmit
    appConfig?: AppConfigOmit
    registrant?: RegistrantOmit
    bookingSegment?: BookingSegmentOmit
    waitingList?: WaitingListOmit
    tripLine?: TripLineOmit
    tripLineStop?: TripLineStopOmit
    routeTripLine?: RouteTripLineOmit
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
    routes: number
    registrants: number
    tripLines: number
  }

  export type EventCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    destinations?: boolean | EventCountOutputTypeCountDestinationsArgs
    routes?: boolean | EventCountOutputTypeCountRoutesArgs
    registrants?: boolean | EventCountOutputTypeCountRegistrantsArgs
    tripLines?: boolean | EventCountOutputTypeCountTripLinesArgs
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
  export type EventCountOutputTypeCountRoutesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RouteWhereInput
  }

  /**
   * EventCountOutputType without action
   */
  export type EventCountOutputTypeCountRegistrantsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RegistrantWhereInput
  }

  /**
   * EventCountOutputType without action
   */
  export type EventCountOutputTypeCountTripLinesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TripLineWhereInput
  }


  /**
   * Count Type DestinationCountOutputType
   */

  export type DestinationCountOutputType = {
    Armada: number
    buses: number
    routesFrom: number
    routesTo: number
    tripLineStops: number
  }

  export type DestinationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Armada?: boolean | DestinationCountOutputTypeCountArmadaArgs
    buses?: boolean | DestinationCountOutputTypeCountBusesArgs
    routesFrom?: boolean | DestinationCountOutputTypeCountRoutesFromArgs
    routesTo?: boolean | DestinationCountOutputTypeCountRoutesToArgs
    tripLineStops?: boolean | DestinationCountOutputTypeCountTripLineStopsArgs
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
  export type DestinationCountOutputTypeCountArmadaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArmadaWhereInput
  }

  /**
   * DestinationCountOutputType without action
   */
  export type DestinationCountOutputTypeCountBusesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BusWhereInput
  }

  /**
   * DestinationCountOutputType without action
   */
  export type DestinationCountOutputTypeCountRoutesFromArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RouteWhereInput
  }

  /**
   * DestinationCountOutputType without action
   */
  export type DestinationCountOutputTypeCountRoutesToArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RouteWhereInput
  }

  /**
   * DestinationCountOutputType without action
   */
  export type DestinationCountOutputTypeCountTripLineStopsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TripLineStopWhereInput
  }


  /**
   * Count Type BusCountOutputType
   */

  export type BusCountOutputType = {
    registrants: number
    routes: number
  }

  export type BusCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    registrants?: boolean | BusCountOutputTypeCountRegistrantsArgs
    routes?: boolean | BusCountOutputTypeCountRoutesArgs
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
   * BusCountOutputType without action
   */
  export type BusCountOutputTypeCountRoutesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RouteWhereInput
  }


  /**
   * Count Type ArmadaCountOutputType
   */

  export type ArmadaCountOutputType = {
    Bus: number
  }

  export type ArmadaCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Bus?: boolean | ArmadaCountOutputTypeCountBusArgs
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
  export type ArmadaCountOutputTypeCountBusArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BusWhereInput
  }


  /**
   * Count Type TransportGroupCountOutputType
   */

  export type TransportGroupCountOutputType = {
    routes: number
    buses: number
  }

  export type TransportGroupCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    routes?: boolean | TransportGroupCountOutputTypeCountRoutesArgs
    buses?: boolean | TransportGroupCountOutputTypeCountBusesArgs
  }

  // Custom InputTypes
  /**
   * TransportGroupCountOutputType without action
   */
  export type TransportGroupCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransportGroupCountOutputType
     */
    select?: TransportGroupCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TransportGroupCountOutputType without action
   */
  export type TransportGroupCountOutputTypeCountRoutesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RouteWhereInput
  }

  /**
   * TransportGroupCountOutputType without action
   */
  export type TransportGroupCountOutputTypeCountBusesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BusWhereInput
  }


  /**
   * Count Type RouteCountOutputType
   */

  export type RouteCountOutputType = {
    segments: number
    tripLines: number
  }

  export type RouteCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    segments?: boolean | RouteCountOutputTypeCountSegmentsArgs
    tripLines?: boolean | RouteCountOutputTypeCountTripLinesArgs
  }

  // Custom InputTypes
  /**
   * RouteCountOutputType without action
   */
  export type RouteCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RouteCountOutputType
     */
    select?: RouteCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RouteCountOutputType without action
   */
  export type RouteCountOutputTypeCountSegmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BookingSegmentWhereInput
  }

  /**
   * RouteCountOutputType without action
   */
  export type RouteCountOutputTypeCountTripLinesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RouteTripLineWhereInput
  }


  /**
   * Count Type RegistrantCountOutputType
   */

  export type RegistrantCountOutputType = {
    segments: number
  }

  export type RegistrantCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    segments?: boolean | RegistrantCountOutputTypeCountSegmentsArgs
  }

  // Custom InputTypes
  /**
   * RegistrantCountOutputType without action
   */
  export type RegistrantCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegistrantCountOutputType
     */
    select?: RegistrantCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RegistrantCountOutputType without action
   */
  export type RegistrantCountOutputTypeCountSegmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BookingSegmentWhereInput
  }


  /**
   * Count Type TripLineCountOutputType
   */

  export type TripLineCountOutputType = {
    stops: number
    routes: number
  }

  export type TripLineCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    stops?: boolean | TripLineCountOutputTypeCountStopsArgs
    routes?: boolean | TripLineCountOutputTypeCountRoutesArgs
  }

  // Custom InputTypes
  /**
   * TripLineCountOutputType without action
   */
  export type TripLineCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLineCountOutputType
     */
    select?: TripLineCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TripLineCountOutputType without action
   */
  export type TripLineCountOutputTypeCountStopsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TripLineStopWhereInput
  }

  /**
   * TripLineCountOutputType without action
   */
  export type TripLineCountOutputTypeCountRoutesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RouteTripLineWhereInput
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
    routes?: boolean | Event$routesArgs<ExtArgs>
    registrants?: boolean | Event$registrantsArgs<ExtArgs>
    tripLines?: boolean | Event$tripLinesArgs<ExtArgs>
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
    routes?: boolean | Event$routesArgs<ExtArgs>
    registrants?: boolean | Event$registrantsArgs<ExtArgs>
    tripLines?: boolean | Event$tripLinesArgs<ExtArgs>
    _count?: boolean | EventCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type EventIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type EventIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $EventPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Event"
    objects: {
      destinations: Prisma.$DestinationPayload<ExtArgs>[]
      routes: Prisma.$RoutePayload<ExtArgs>[]
      registrants: Prisma.$RegistrantPayload<ExtArgs>[]
      tripLines: Prisma.$TripLinePayload<ExtArgs>[]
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
    routes<T extends Event$routesArgs<ExtArgs> = {}>(args?: Subset<T, Event$routesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoutePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    registrants<T extends Event$registrantsArgs<ExtArgs> = {}>(args?: Subset<T, Event$registrantsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RegistrantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    tripLines<T extends Event$tripLinesArgs<ExtArgs> = {}>(args?: Subset<T, Event$tripLinesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TripLinePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Event.routes
   */
  export type Event$routesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Route
     */
    select?: RouteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Route
     */
    omit?: RouteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteInclude<ExtArgs> | null
    where?: RouteWhereInput
    orderBy?: RouteOrderByWithRelationInput | RouteOrderByWithRelationInput[]
    cursor?: RouteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RouteScalarFieldEnum | RouteScalarFieldEnum[]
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
   * Event.tripLines
   */
  export type Event$tripLinesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLine
     */
    select?: TripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLine
     */
    omit?: TripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineInclude<ExtArgs> | null
    where?: TripLineWhereInput
    orderBy?: TripLineOrderByWithRelationInput | TripLineOrderByWithRelationInput[]
    cursor?: TripLineWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TripLineScalarFieldEnum | TripLineScalarFieldEnum[]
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
    city: string | null
    region: string | null
    code: string | null
    quota: number | null
    isOpen: boolean | null
    eventId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DestinationMaxAggregateOutputType = {
    id: number | null
    name: string | null
    city: string | null
    region: string | null
    code: string | null
    quota: number | null
    isOpen: boolean | null
    eventId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DestinationCountAggregateOutputType = {
    id: number
    name: number
    city: number
    region: number
    code: number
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
    city?: true
    region?: true
    code?: true
    quota?: true
    isOpen?: true
    eventId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DestinationMaxAggregateInputType = {
    id?: true
    name?: true
    city?: true
    region?: true
    code?: true
    quota?: true
    isOpen?: true
    eventId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DestinationCountAggregateInputType = {
    id?: true
    name?: true
    city?: true
    region?: true
    code?: true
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
    city: string | null
    region: string | null
    code: string | null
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
    city?: boolean
    region?: boolean
    code?: boolean
    quota?: boolean
    isOpen?: boolean
    eventId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    event?: boolean | EventDefaultArgs<ExtArgs>
    Armada?: boolean | Destination$ArmadaArgs<ExtArgs>
    buses?: boolean | Destination$busesArgs<ExtArgs>
    routesFrom?: boolean | Destination$routesFromArgs<ExtArgs>
    routesTo?: boolean | Destination$routesToArgs<ExtArgs>
    tripLineStops?: boolean | Destination$tripLineStopsArgs<ExtArgs>
    _count?: boolean | DestinationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["destination"]>

  export type DestinationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    city?: boolean
    region?: boolean
    code?: boolean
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
    city?: boolean
    region?: boolean
    code?: boolean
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
    city?: boolean
    region?: boolean
    code?: boolean
    quota?: boolean
    isOpen?: boolean
    eventId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type DestinationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "city" | "region" | "code" | "quota" | "isOpen" | "eventId" | "createdAt" | "updatedAt", ExtArgs["result"]["destination"]>
  export type DestinationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    event?: boolean | EventDefaultArgs<ExtArgs>
    Armada?: boolean | Destination$ArmadaArgs<ExtArgs>
    buses?: boolean | Destination$busesArgs<ExtArgs>
    routesFrom?: boolean | Destination$routesFromArgs<ExtArgs>
    routesTo?: boolean | Destination$routesToArgs<ExtArgs>
    tripLineStops?: boolean | Destination$tripLineStopsArgs<ExtArgs>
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
      event: Prisma.$EventPayload<ExtArgs>
      Armada: Prisma.$ArmadaPayload<ExtArgs>[]
      buses: Prisma.$BusPayload<ExtArgs>[]
      routesFrom: Prisma.$RoutePayload<ExtArgs>[]
      routesTo: Prisma.$RoutePayload<ExtArgs>[]
      tripLineStops: Prisma.$TripLineStopPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      city: string | null
      region: string | null
      code: string | null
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
    event<T extends EventDefaultArgs<ExtArgs> = {}>(args?: Subset<T, EventDefaultArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    Armada<T extends Destination$ArmadaArgs<ExtArgs> = {}>(args?: Subset<T, Destination$ArmadaArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArmadaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    buses<T extends Destination$busesArgs<ExtArgs> = {}>(args?: Subset<T, Destination$busesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BusPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    routesFrom<T extends Destination$routesFromArgs<ExtArgs> = {}>(args?: Subset<T, Destination$routesFromArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoutePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    routesTo<T extends Destination$routesToArgs<ExtArgs> = {}>(args?: Subset<T, Destination$routesToArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoutePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    tripLineStops<T extends Destination$tripLineStopsArgs<ExtArgs> = {}>(args?: Subset<T, Destination$tripLineStopsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TripLineStopPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
    readonly city: FieldRef<"Destination", 'String'>
    readonly region: FieldRef<"Destination", 'String'>
    readonly code: FieldRef<"Destination", 'String'>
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
   * Destination.Armada
   */
  export type Destination$ArmadaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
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
   * Destination.routesFrom
   */
  export type Destination$routesFromArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Route
     */
    select?: RouteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Route
     */
    omit?: RouteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteInclude<ExtArgs> | null
    where?: RouteWhereInput
    orderBy?: RouteOrderByWithRelationInput | RouteOrderByWithRelationInput[]
    cursor?: RouteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RouteScalarFieldEnum | RouteScalarFieldEnum[]
  }

  /**
   * Destination.routesTo
   */
  export type Destination$routesToArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Route
     */
    select?: RouteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Route
     */
    omit?: RouteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteInclude<ExtArgs> | null
    where?: RouteWhereInput
    orderBy?: RouteOrderByWithRelationInput | RouteOrderByWithRelationInput[]
    cursor?: RouteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RouteScalarFieldEnum | RouteScalarFieldEnum[]
  }

  /**
   * Destination.tripLineStops
   */
  export type Destination$tripLineStopsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLineStop
     */
    select?: TripLineStopSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLineStop
     */
    omit?: TripLineStopOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineStopInclude<ExtArgs> | null
    where?: TripLineStopWhereInput
    orderBy?: TripLineStopOrderByWithRelationInput | TripLineStopOrderByWithRelationInput[]
    cursor?: TripLineStopWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TripLineStopScalarFieldEnum | TripLineStopScalarFieldEnum[]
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
    transportGroupId: number | null
  }

  export type BusSumAggregateOutputType = {
    id: number | null
    seats: number | null
    destinationId: number | null
    armadaId: number | null
    transportGroupId: number | null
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
    transportGroupId: number | null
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
    transportGroupId: number | null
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
    transportGroupId: number
    status: number
    _all: number
  }


  export type BusAvgAggregateInputType = {
    id?: true
    seats?: true
    destinationId?: true
    armadaId?: true
    transportGroupId?: true
  }

  export type BusSumAggregateInputType = {
    id?: true
    seats?: true
    destinationId?: true
    armadaId?: true
    transportGroupId?: true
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
    transportGroupId?: true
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
    transportGroupId?: true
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
    transportGroupId?: true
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
    armadaId: number | null
    transportGroupId: number | null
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
    transportGroupId?: boolean
    status?: boolean
    Armada?: boolean | Bus$ArmadaArgs<ExtArgs>
    transportGroup?: boolean | Bus$transportGroupArgs<ExtArgs>
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
    registrants?: boolean | Bus$registrantsArgs<ExtArgs>
    routes?: boolean | Bus$routesArgs<ExtArgs>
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
    transportGroupId?: boolean
    status?: boolean
    Armada?: boolean | Bus$ArmadaArgs<ExtArgs>
    transportGroup?: boolean | Bus$transportGroupArgs<ExtArgs>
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
    transportGroupId?: boolean
    status?: boolean
    Armada?: boolean | Bus$ArmadaArgs<ExtArgs>
    transportGroup?: boolean | Bus$transportGroupArgs<ExtArgs>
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
    transportGroupId?: boolean
    status?: boolean
  }

  export type BusOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "nopol" | "seats" | "destinationId" | "createdAt" | "updatedAt" | "armadaId" | "transportGroupId" | "status", ExtArgs["result"]["bus"]>
  export type BusInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Armada?: boolean | Bus$ArmadaArgs<ExtArgs>
    transportGroup?: boolean | Bus$transportGroupArgs<ExtArgs>
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
    registrants?: boolean | Bus$registrantsArgs<ExtArgs>
    routes?: boolean | Bus$routesArgs<ExtArgs>
    _count?: boolean | BusCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type BusIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Armada?: boolean | Bus$ArmadaArgs<ExtArgs>
    transportGroup?: boolean | Bus$transportGroupArgs<ExtArgs>
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
  }
  export type BusIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Armada?: boolean | Bus$ArmadaArgs<ExtArgs>
    transportGroup?: boolean | Bus$transportGroupArgs<ExtArgs>
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
  }

  export type $BusPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Bus"
    objects: {
      Armada: Prisma.$ArmadaPayload<ExtArgs> | null
      transportGroup: Prisma.$TransportGroupPayload<ExtArgs> | null
      destination: Prisma.$DestinationPayload<ExtArgs>
      registrants: Prisma.$RegistrantPayload<ExtArgs>[]
      routes: Prisma.$RoutePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      nopol: string
      seats: number
      destinationId: number
      createdAt: Date
      updatedAt: Date
      armadaId: number | null
      transportGroupId: number | null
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
    Armada<T extends Bus$ArmadaArgs<ExtArgs> = {}>(args?: Subset<T, Bus$ArmadaArgs<ExtArgs>>): Prisma__ArmadaClient<$Result.GetResult<Prisma.$ArmadaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    transportGroup<T extends Bus$transportGroupArgs<ExtArgs> = {}>(args?: Subset<T, Bus$transportGroupArgs<ExtArgs>>): Prisma__TransportGroupClient<$Result.GetResult<Prisma.$TransportGroupPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    destination<T extends DestinationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DestinationDefaultArgs<ExtArgs>>): Prisma__DestinationClient<$Result.GetResult<Prisma.$DestinationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    registrants<T extends Bus$registrantsArgs<ExtArgs> = {}>(args?: Subset<T, Bus$registrantsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RegistrantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    routes<T extends Bus$routesArgs<ExtArgs> = {}>(args?: Subset<T, Bus$routesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoutePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
    readonly transportGroupId: FieldRef<"Bus", 'Int'>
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
   * Bus.Armada
   */
  export type Bus$ArmadaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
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
  }

  /**
   * Bus.transportGroup
   */
  export type Bus$transportGroupArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransportGroup
     */
    select?: TransportGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransportGroup
     */
    omit?: TransportGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransportGroupInclude<ExtArgs> | null
    where?: TransportGroupWhereInput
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
   * Bus.routes
   */
  export type Bus$routesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Route
     */
    select?: RouteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Route
     */
    omit?: RouteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteInclude<ExtArgs> | null
    where?: RouteWhereInput
    orderBy?: RouteOrderByWithRelationInput | RouteOrderByWithRelationInput[]
    cursor?: RouteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RouteScalarFieldEnum | RouteScalarFieldEnum[]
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
    Destination?: boolean | DestinationDefaultArgs<ExtArgs>
    Bus?: boolean | Armada$BusArgs<ExtArgs>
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
    Destination?: boolean | DestinationDefaultArgs<ExtArgs>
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
    Destination?: boolean | DestinationDefaultArgs<ExtArgs>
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
    Destination?: boolean | DestinationDefaultArgs<ExtArgs>
    Bus?: boolean | Armada$BusArgs<ExtArgs>
    _count?: boolean | ArmadaCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ArmadaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Destination?: boolean | DestinationDefaultArgs<ExtArgs>
  }
  export type ArmadaIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Destination?: boolean | DestinationDefaultArgs<ExtArgs>
  }

  export type $ArmadaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Armada"
    objects: {
      Destination: Prisma.$DestinationPayload<ExtArgs>
      Bus: Prisma.$BusPayload<ExtArgs>[]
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
    Destination<T extends DestinationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DestinationDefaultArgs<ExtArgs>>): Prisma__DestinationClient<$Result.GetResult<Prisma.$DestinationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    Bus<T extends Armada$BusArgs<ExtArgs> = {}>(args?: Subset<T, Armada$BusArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BusPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Armada.Bus
   */
  export type Armada$BusArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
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
   * Model TransportGroup
   */

  export type AggregateTransportGroup = {
    _count: TransportGroupCountAggregateOutputType | null
    _avg: TransportGroupAvgAggregateOutputType | null
    _sum: TransportGroupSumAggregateOutputType | null
    _min: TransportGroupMinAggregateOutputType | null
    _max: TransportGroupMaxAggregateOutputType | null
  }

  export type TransportGroupAvgAggregateOutputType = {
    id: number | null
  }

  export type TransportGroupSumAggregateOutputType = {
    id: number | null
  }

  export type TransportGroupMinAggregateOutputType = {
    id: number | null
    name: string | null
    type: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TransportGroupMaxAggregateOutputType = {
    id: number | null
    name: string | null
    type: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TransportGroupCountAggregateOutputType = {
    id: number
    name: number
    type: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TransportGroupAvgAggregateInputType = {
    id?: true
  }

  export type TransportGroupSumAggregateInputType = {
    id?: true
  }

  export type TransportGroupMinAggregateInputType = {
    id?: true
    name?: true
    type?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TransportGroupMaxAggregateInputType = {
    id?: true
    name?: true
    type?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TransportGroupCountAggregateInputType = {
    id?: true
    name?: true
    type?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TransportGroupAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TransportGroup to aggregate.
     */
    where?: TransportGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransportGroups to fetch.
     */
    orderBy?: TransportGroupOrderByWithRelationInput | TransportGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TransportGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransportGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransportGroups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TransportGroups
    **/
    _count?: true | TransportGroupCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TransportGroupAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TransportGroupSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TransportGroupMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TransportGroupMaxAggregateInputType
  }

  export type GetTransportGroupAggregateType<T extends TransportGroupAggregateArgs> = {
        [P in keyof T & keyof AggregateTransportGroup]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTransportGroup[P]>
      : GetScalarType<T[P], AggregateTransportGroup[P]>
  }




  export type TransportGroupGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransportGroupWhereInput
    orderBy?: TransportGroupOrderByWithAggregationInput | TransportGroupOrderByWithAggregationInput[]
    by: TransportGroupScalarFieldEnum[] | TransportGroupScalarFieldEnum
    having?: TransportGroupScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TransportGroupCountAggregateInputType | true
    _avg?: TransportGroupAvgAggregateInputType
    _sum?: TransportGroupSumAggregateInputType
    _min?: TransportGroupMinAggregateInputType
    _max?: TransportGroupMaxAggregateInputType
  }

  export type TransportGroupGroupByOutputType = {
    id: number
    name: string
    type: string
    createdAt: Date
    updatedAt: Date
    _count: TransportGroupCountAggregateOutputType | null
    _avg: TransportGroupAvgAggregateOutputType | null
    _sum: TransportGroupSumAggregateOutputType | null
    _min: TransportGroupMinAggregateOutputType | null
    _max: TransportGroupMaxAggregateOutputType | null
  }

  type GetTransportGroupGroupByPayload<T extends TransportGroupGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TransportGroupGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TransportGroupGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TransportGroupGroupByOutputType[P]>
            : GetScalarType<T[P], TransportGroupGroupByOutputType[P]>
        }
      >
    >


  export type TransportGroupSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    type?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    routes?: boolean | TransportGroup$routesArgs<ExtArgs>
    buses?: boolean | TransportGroup$busesArgs<ExtArgs>
    _count?: boolean | TransportGroupCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transportGroup"]>

  export type TransportGroupSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    type?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["transportGroup"]>

  export type TransportGroupSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    type?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["transportGroup"]>

  export type TransportGroupSelectScalar = {
    id?: boolean
    name?: boolean
    type?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TransportGroupOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "type" | "createdAt" | "updatedAt", ExtArgs["result"]["transportGroup"]>
  export type TransportGroupInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    routes?: boolean | TransportGroup$routesArgs<ExtArgs>
    buses?: boolean | TransportGroup$busesArgs<ExtArgs>
    _count?: boolean | TransportGroupCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TransportGroupIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type TransportGroupIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $TransportGroupPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TransportGroup"
    objects: {
      routes: Prisma.$RoutePayload<ExtArgs>[]
      buses: Prisma.$BusPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      type: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["transportGroup"]>
    composites: {}
  }

  type TransportGroupGetPayload<S extends boolean | null | undefined | TransportGroupDefaultArgs> = $Result.GetResult<Prisma.$TransportGroupPayload, S>

  type TransportGroupCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TransportGroupFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TransportGroupCountAggregateInputType | true
    }

  export interface TransportGroupDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TransportGroup'], meta: { name: 'TransportGroup' } }
    /**
     * Find zero or one TransportGroup that matches the filter.
     * @param {TransportGroupFindUniqueArgs} args - Arguments to find a TransportGroup
     * @example
     * // Get one TransportGroup
     * const transportGroup = await prisma.transportGroup.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TransportGroupFindUniqueArgs>(args: SelectSubset<T, TransportGroupFindUniqueArgs<ExtArgs>>): Prisma__TransportGroupClient<$Result.GetResult<Prisma.$TransportGroupPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TransportGroup that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TransportGroupFindUniqueOrThrowArgs} args - Arguments to find a TransportGroup
     * @example
     * // Get one TransportGroup
     * const transportGroup = await prisma.transportGroup.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TransportGroupFindUniqueOrThrowArgs>(args: SelectSubset<T, TransportGroupFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TransportGroupClient<$Result.GetResult<Prisma.$TransportGroupPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TransportGroup that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransportGroupFindFirstArgs} args - Arguments to find a TransportGroup
     * @example
     * // Get one TransportGroup
     * const transportGroup = await prisma.transportGroup.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TransportGroupFindFirstArgs>(args?: SelectSubset<T, TransportGroupFindFirstArgs<ExtArgs>>): Prisma__TransportGroupClient<$Result.GetResult<Prisma.$TransportGroupPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TransportGroup that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransportGroupFindFirstOrThrowArgs} args - Arguments to find a TransportGroup
     * @example
     * // Get one TransportGroup
     * const transportGroup = await prisma.transportGroup.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TransportGroupFindFirstOrThrowArgs>(args?: SelectSubset<T, TransportGroupFindFirstOrThrowArgs<ExtArgs>>): Prisma__TransportGroupClient<$Result.GetResult<Prisma.$TransportGroupPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TransportGroups that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransportGroupFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TransportGroups
     * const transportGroups = await prisma.transportGroup.findMany()
     * 
     * // Get first 10 TransportGroups
     * const transportGroups = await prisma.transportGroup.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const transportGroupWithIdOnly = await prisma.transportGroup.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TransportGroupFindManyArgs>(args?: SelectSubset<T, TransportGroupFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransportGroupPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TransportGroup.
     * @param {TransportGroupCreateArgs} args - Arguments to create a TransportGroup.
     * @example
     * // Create one TransportGroup
     * const TransportGroup = await prisma.transportGroup.create({
     *   data: {
     *     // ... data to create a TransportGroup
     *   }
     * })
     * 
     */
    create<T extends TransportGroupCreateArgs>(args: SelectSubset<T, TransportGroupCreateArgs<ExtArgs>>): Prisma__TransportGroupClient<$Result.GetResult<Prisma.$TransportGroupPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TransportGroups.
     * @param {TransportGroupCreateManyArgs} args - Arguments to create many TransportGroups.
     * @example
     * // Create many TransportGroups
     * const transportGroup = await prisma.transportGroup.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TransportGroupCreateManyArgs>(args?: SelectSubset<T, TransportGroupCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TransportGroups and returns the data saved in the database.
     * @param {TransportGroupCreateManyAndReturnArgs} args - Arguments to create many TransportGroups.
     * @example
     * // Create many TransportGroups
     * const transportGroup = await prisma.transportGroup.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TransportGroups and only return the `id`
     * const transportGroupWithIdOnly = await prisma.transportGroup.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TransportGroupCreateManyAndReturnArgs>(args?: SelectSubset<T, TransportGroupCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransportGroupPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TransportGroup.
     * @param {TransportGroupDeleteArgs} args - Arguments to delete one TransportGroup.
     * @example
     * // Delete one TransportGroup
     * const TransportGroup = await prisma.transportGroup.delete({
     *   where: {
     *     // ... filter to delete one TransportGroup
     *   }
     * })
     * 
     */
    delete<T extends TransportGroupDeleteArgs>(args: SelectSubset<T, TransportGroupDeleteArgs<ExtArgs>>): Prisma__TransportGroupClient<$Result.GetResult<Prisma.$TransportGroupPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TransportGroup.
     * @param {TransportGroupUpdateArgs} args - Arguments to update one TransportGroup.
     * @example
     * // Update one TransportGroup
     * const transportGroup = await prisma.transportGroup.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TransportGroupUpdateArgs>(args: SelectSubset<T, TransportGroupUpdateArgs<ExtArgs>>): Prisma__TransportGroupClient<$Result.GetResult<Prisma.$TransportGroupPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TransportGroups.
     * @param {TransportGroupDeleteManyArgs} args - Arguments to filter TransportGroups to delete.
     * @example
     * // Delete a few TransportGroups
     * const { count } = await prisma.transportGroup.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TransportGroupDeleteManyArgs>(args?: SelectSubset<T, TransportGroupDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TransportGroups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransportGroupUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TransportGroups
     * const transportGroup = await prisma.transportGroup.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TransportGroupUpdateManyArgs>(args: SelectSubset<T, TransportGroupUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TransportGroups and returns the data updated in the database.
     * @param {TransportGroupUpdateManyAndReturnArgs} args - Arguments to update many TransportGroups.
     * @example
     * // Update many TransportGroups
     * const transportGroup = await prisma.transportGroup.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TransportGroups and only return the `id`
     * const transportGroupWithIdOnly = await prisma.transportGroup.updateManyAndReturn({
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
    updateManyAndReturn<T extends TransportGroupUpdateManyAndReturnArgs>(args: SelectSubset<T, TransportGroupUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransportGroupPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TransportGroup.
     * @param {TransportGroupUpsertArgs} args - Arguments to update or create a TransportGroup.
     * @example
     * // Update or create a TransportGroup
     * const transportGroup = await prisma.transportGroup.upsert({
     *   create: {
     *     // ... data to create a TransportGroup
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TransportGroup we want to update
     *   }
     * })
     */
    upsert<T extends TransportGroupUpsertArgs>(args: SelectSubset<T, TransportGroupUpsertArgs<ExtArgs>>): Prisma__TransportGroupClient<$Result.GetResult<Prisma.$TransportGroupPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TransportGroups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransportGroupCountArgs} args - Arguments to filter TransportGroups to count.
     * @example
     * // Count the number of TransportGroups
     * const count = await prisma.transportGroup.count({
     *   where: {
     *     // ... the filter for the TransportGroups we want to count
     *   }
     * })
    **/
    count<T extends TransportGroupCountArgs>(
      args?: Subset<T, TransportGroupCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TransportGroupCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TransportGroup.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransportGroupAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TransportGroupAggregateArgs>(args: Subset<T, TransportGroupAggregateArgs>): Prisma.PrismaPromise<GetTransportGroupAggregateType<T>>

    /**
     * Group by TransportGroup.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransportGroupGroupByArgs} args - Group by arguments.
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
      T extends TransportGroupGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TransportGroupGroupByArgs['orderBy'] }
        : { orderBy?: TransportGroupGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, TransportGroupGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTransportGroupGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TransportGroup model
   */
  readonly fields: TransportGroupFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TransportGroup.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TransportGroupClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    routes<T extends TransportGroup$routesArgs<ExtArgs> = {}>(args?: Subset<T, TransportGroup$routesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoutePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    buses<T extends TransportGroup$busesArgs<ExtArgs> = {}>(args?: Subset<T, TransportGroup$busesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BusPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the TransportGroup model
   */
  interface TransportGroupFieldRefs {
    readonly id: FieldRef<"TransportGroup", 'Int'>
    readonly name: FieldRef<"TransportGroup", 'String'>
    readonly type: FieldRef<"TransportGroup", 'String'>
    readonly createdAt: FieldRef<"TransportGroup", 'DateTime'>
    readonly updatedAt: FieldRef<"TransportGroup", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TransportGroup findUnique
   */
  export type TransportGroupFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransportGroup
     */
    select?: TransportGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransportGroup
     */
    omit?: TransportGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransportGroupInclude<ExtArgs> | null
    /**
     * Filter, which TransportGroup to fetch.
     */
    where: TransportGroupWhereUniqueInput
  }

  /**
   * TransportGroup findUniqueOrThrow
   */
  export type TransportGroupFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransportGroup
     */
    select?: TransportGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransportGroup
     */
    omit?: TransportGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransportGroupInclude<ExtArgs> | null
    /**
     * Filter, which TransportGroup to fetch.
     */
    where: TransportGroupWhereUniqueInput
  }

  /**
   * TransportGroup findFirst
   */
  export type TransportGroupFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransportGroup
     */
    select?: TransportGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransportGroup
     */
    omit?: TransportGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransportGroupInclude<ExtArgs> | null
    /**
     * Filter, which TransportGroup to fetch.
     */
    where?: TransportGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransportGroups to fetch.
     */
    orderBy?: TransportGroupOrderByWithRelationInput | TransportGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TransportGroups.
     */
    cursor?: TransportGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransportGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransportGroups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TransportGroups.
     */
    distinct?: TransportGroupScalarFieldEnum | TransportGroupScalarFieldEnum[]
  }

  /**
   * TransportGroup findFirstOrThrow
   */
  export type TransportGroupFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransportGroup
     */
    select?: TransportGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransportGroup
     */
    omit?: TransportGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransportGroupInclude<ExtArgs> | null
    /**
     * Filter, which TransportGroup to fetch.
     */
    where?: TransportGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransportGroups to fetch.
     */
    orderBy?: TransportGroupOrderByWithRelationInput | TransportGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TransportGroups.
     */
    cursor?: TransportGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransportGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransportGroups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TransportGroups.
     */
    distinct?: TransportGroupScalarFieldEnum | TransportGroupScalarFieldEnum[]
  }

  /**
   * TransportGroup findMany
   */
  export type TransportGroupFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransportGroup
     */
    select?: TransportGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransportGroup
     */
    omit?: TransportGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransportGroupInclude<ExtArgs> | null
    /**
     * Filter, which TransportGroups to fetch.
     */
    where?: TransportGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransportGroups to fetch.
     */
    orderBy?: TransportGroupOrderByWithRelationInput | TransportGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TransportGroups.
     */
    cursor?: TransportGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransportGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransportGroups.
     */
    skip?: number
    distinct?: TransportGroupScalarFieldEnum | TransportGroupScalarFieldEnum[]
  }

  /**
   * TransportGroup create
   */
  export type TransportGroupCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransportGroup
     */
    select?: TransportGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransportGroup
     */
    omit?: TransportGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransportGroupInclude<ExtArgs> | null
    /**
     * The data needed to create a TransportGroup.
     */
    data: XOR<TransportGroupCreateInput, TransportGroupUncheckedCreateInput>
  }

  /**
   * TransportGroup createMany
   */
  export type TransportGroupCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TransportGroups.
     */
    data: TransportGroupCreateManyInput | TransportGroupCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TransportGroup createManyAndReturn
   */
  export type TransportGroupCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransportGroup
     */
    select?: TransportGroupSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TransportGroup
     */
    omit?: TransportGroupOmit<ExtArgs> | null
    /**
     * The data used to create many TransportGroups.
     */
    data: TransportGroupCreateManyInput | TransportGroupCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TransportGroup update
   */
  export type TransportGroupUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransportGroup
     */
    select?: TransportGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransportGroup
     */
    omit?: TransportGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransportGroupInclude<ExtArgs> | null
    /**
     * The data needed to update a TransportGroup.
     */
    data: XOR<TransportGroupUpdateInput, TransportGroupUncheckedUpdateInput>
    /**
     * Choose, which TransportGroup to update.
     */
    where: TransportGroupWhereUniqueInput
  }

  /**
   * TransportGroup updateMany
   */
  export type TransportGroupUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TransportGroups.
     */
    data: XOR<TransportGroupUpdateManyMutationInput, TransportGroupUncheckedUpdateManyInput>
    /**
     * Filter which TransportGroups to update
     */
    where?: TransportGroupWhereInput
    /**
     * Limit how many TransportGroups to update.
     */
    limit?: number
  }

  /**
   * TransportGroup updateManyAndReturn
   */
  export type TransportGroupUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransportGroup
     */
    select?: TransportGroupSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TransportGroup
     */
    omit?: TransportGroupOmit<ExtArgs> | null
    /**
     * The data used to update TransportGroups.
     */
    data: XOR<TransportGroupUpdateManyMutationInput, TransportGroupUncheckedUpdateManyInput>
    /**
     * Filter which TransportGroups to update
     */
    where?: TransportGroupWhereInput
    /**
     * Limit how many TransportGroups to update.
     */
    limit?: number
  }

  /**
   * TransportGroup upsert
   */
  export type TransportGroupUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransportGroup
     */
    select?: TransportGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransportGroup
     */
    omit?: TransportGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransportGroupInclude<ExtArgs> | null
    /**
     * The filter to search for the TransportGroup to update in case it exists.
     */
    where: TransportGroupWhereUniqueInput
    /**
     * In case the TransportGroup found by the `where` argument doesn't exist, create a new TransportGroup with this data.
     */
    create: XOR<TransportGroupCreateInput, TransportGroupUncheckedCreateInput>
    /**
     * In case the TransportGroup was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TransportGroupUpdateInput, TransportGroupUncheckedUpdateInput>
  }

  /**
   * TransportGroup delete
   */
  export type TransportGroupDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransportGroup
     */
    select?: TransportGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransportGroup
     */
    omit?: TransportGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransportGroupInclude<ExtArgs> | null
    /**
     * Filter which TransportGroup to delete.
     */
    where: TransportGroupWhereUniqueInput
  }

  /**
   * TransportGroup deleteMany
   */
  export type TransportGroupDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TransportGroups to delete
     */
    where?: TransportGroupWhereInput
    /**
     * Limit how many TransportGroups to delete.
     */
    limit?: number
  }

  /**
   * TransportGroup.routes
   */
  export type TransportGroup$routesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Route
     */
    select?: RouteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Route
     */
    omit?: RouteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteInclude<ExtArgs> | null
    where?: RouteWhereInput
    orderBy?: RouteOrderByWithRelationInput | RouteOrderByWithRelationInput[]
    cursor?: RouteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RouteScalarFieldEnum | RouteScalarFieldEnum[]
  }

  /**
   * TransportGroup.buses
   */
  export type TransportGroup$busesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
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
   * TransportGroup without action
   */
  export type TransportGroupDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransportGroup
     */
    select?: TransportGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransportGroup
     */
    omit?: TransportGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransportGroupInclude<ExtArgs> | null
  }


  /**
   * Model Route
   */

  export type AggregateRoute = {
    _count: RouteCountAggregateOutputType | null
    _avg: RouteAvgAggregateOutputType | null
    _sum: RouteSumAggregateOutputType | null
    _min: RouteMinAggregateOutputType | null
    _max: RouteMaxAggregateOutputType | null
  }

  export type RouteAvgAggregateOutputType = {
    id: number | null
    eventId: number | null
    originId: number | null
    destinationId: number | null
    transportGroupId: number | null
    capacityTotal: number | null
    capacityUsed: number | null
    quota: number | null
    busId: number | null
    price: Decimal | null
    duration: number | null
  }

  export type RouteSumAggregateOutputType = {
    id: number | null
    eventId: number | null
    originId: number | null
    destinationId: number | null
    transportGroupId: number | null
    capacityTotal: number | null
    capacityUsed: number | null
    quota: number | null
    busId: number | null
    price: Decimal | null
    duration: number | null
  }

  export type RouteMinAggregateOutputType = {
    id: number | null
    eventId: number | null
    originId: number | null
    destinationId: number | null
    transportGroupId: number | null
    capacityTotal: number | null
    capacityUsed: number | null
    quota: number | null
    busId: number | null
    price: Decimal | null
    duration: number | null
    departureDate: Date | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RouteMaxAggregateOutputType = {
    id: number | null
    eventId: number | null
    originId: number | null
    destinationId: number | null
    transportGroupId: number | null
    capacityTotal: number | null
    capacityUsed: number | null
    quota: number | null
    busId: number | null
    price: Decimal | null
    duration: number | null
    departureDate: Date | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RouteCountAggregateOutputType = {
    id: number
    eventId: number
    originId: number
    destinationId: number
    transportGroupId: number
    capacityTotal: number
    capacityUsed: number
    quota: number
    busId: number
    price: number
    duration: number
    departureDate: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type RouteAvgAggregateInputType = {
    id?: true
    eventId?: true
    originId?: true
    destinationId?: true
    transportGroupId?: true
    capacityTotal?: true
    capacityUsed?: true
    quota?: true
    busId?: true
    price?: true
    duration?: true
  }

  export type RouteSumAggregateInputType = {
    id?: true
    eventId?: true
    originId?: true
    destinationId?: true
    transportGroupId?: true
    capacityTotal?: true
    capacityUsed?: true
    quota?: true
    busId?: true
    price?: true
    duration?: true
  }

  export type RouteMinAggregateInputType = {
    id?: true
    eventId?: true
    originId?: true
    destinationId?: true
    transportGroupId?: true
    capacityTotal?: true
    capacityUsed?: true
    quota?: true
    busId?: true
    price?: true
    duration?: true
    departureDate?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RouteMaxAggregateInputType = {
    id?: true
    eventId?: true
    originId?: true
    destinationId?: true
    transportGroupId?: true
    capacityTotal?: true
    capacityUsed?: true
    quota?: true
    busId?: true
    price?: true
    duration?: true
    departureDate?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RouteCountAggregateInputType = {
    id?: true
    eventId?: true
    originId?: true
    destinationId?: true
    transportGroupId?: true
    capacityTotal?: true
    capacityUsed?: true
    quota?: true
    busId?: true
    price?: true
    duration?: true
    departureDate?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type RouteAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Route to aggregate.
     */
    where?: RouteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Routes to fetch.
     */
    orderBy?: RouteOrderByWithRelationInput | RouteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RouteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Routes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Routes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Routes
    **/
    _count?: true | RouteCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RouteAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RouteSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RouteMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RouteMaxAggregateInputType
  }

  export type GetRouteAggregateType<T extends RouteAggregateArgs> = {
        [P in keyof T & keyof AggregateRoute]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRoute[P]>
      : GetScalarType<T[P], AggregateRoute[P]>
  }




  export type RouteGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RouteWhereInput
    orderBy?: RouteOrderByWithAggregationInput | RouteOrderByWithAggregationInput[]
    by: RouteScalarFieldEnum[] | RouteScalarFieldEnum
    having?: RouteScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RouteCountAggregateInputType | true
    _avg?: RouteAvgAggregateInputType
    _sum?: RouteSumAggregateInputType
    _min?: RouteMinAggregateInputType
    _max?: RouteMaxAggregateInputType
  }

  export type RouteGroupByOutputType = {
    id: number
    eventId: number
    originId: number
    destinationId: number
    transportGroupId: number
    capacityTotal: number
    capacityUsed: number
    quota: number
    busId: number | null
    price: Decimal
    duration: number | null
    departureDate: Date | null
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: RouteCountAggregateOutputType | null
    _avg: RouteAvgAggregateOutputType | null
    _sum: RouteSumAggregateOutputType | null
    _min: RouteMinAggregateOutputType | null
    _max: RouteMaxAggregateOutputType | null
  }

  type GetRouteGroupByPayload<T extends RouteGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RouteGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RouteGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RouteGroupByOutputType[P]>
            : GetScalarType<T[P], RouteGroupByOutputType[P]>
        }
      >
    >


  export type RouteSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventId?: boolean
    originId?: boolean
    destinationId?: boolean
    transportGroupId?: boolean
    capacityTotal?: boolean
    capacityUsed?: boolean
    quota?: boolean
    busId?: boolean
    price?: boolean
    duration?: boolean
    departureDate?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    event?: boolean | EventDefaultArgs<ExtArgs>
    transportGroup?: boolean | TransportGroupDefaultArgs<ExtArgs>
    bus?: boolean | Route$busArgs<ExtArgs>
    origin?: boolean | DestinationDefaultArgs<ExtArgs>
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
    segments?: boolean | Route$segmentsArgs<ExtArgs>
    tripLines?: boolean | Route$tripLinesArgs<ExtArgs>
    _count?: boolean | RouteCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["route"]>

  export type RouteSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventId?: boolean
    originId?: boolean
    destinationId?: boolean
    transportGroupId?: boolean
    capacityTotal?: boolean
    capacityUsed?: boolean
    quota?: boolean
    busId?: boolean
    price?: boolean
    duration?: boolean
    departureDate?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    event?: boolean | EventDefaultArgs<ExtArgs>
    transportGroup?: boolean | TransportGroupDefaultArgs<ExtArgs>
    bus?: boolean | Route$busArgs<ExtArgs>
    origin?: boolean | DestinationDefaultArgs<ExtArgs>
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["route"]>

  export type RouteSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventId?: boolean
    originId?: boolean
    destinationId?: boolean
    transportGroupId?: boolean
    capacityTotal?: boolean
    capacityUsed?: boolean
    quota?: boolean
    busId?: boolean
    price?: boolean
    duration?: boolean
    departureDate?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    event?: boolean | EventDefaultArgs<ExtArgs>
    transportGroup?: boolean | TransportGroupDefaultArgs<ExtArgs>
    bus?: boolean | Route$busArgs<ExtArgs>
    origin?: boolean | DestinationDefaultArgs<ExtArgs>
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["route"]>

  export type RouteSelectScalar = {
    id?: boolean
    eventId?: boolean
    originId?: boolean
    destinationId?: boolean
    transportGroupId?: boolean
    capacityTotal?: boolean
    capacityUsed?: boolean
    quota?: boolean
    busId?: boolean
    price?: boolean
    duration?: boolean
    departureDate?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type RouteOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "eventId" | "originId" | "destinationId" | "transportGroupId" | "capacityTotal" | "capacityUsed" | "quota" | "busId" | "price" | "duration" | "departureDate" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["route"]>
  export type RouteInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    event?: boolean | EventDefaultArgs<ExtArgs>
    transportGroup?: boolean | TransportGroupDefaultArgs<ExtArgs>
    bus?: boolean | Route$busArgs<ExtArgs>
    origin?: boolean | DestinationDefaultArgs<ExtArgs>
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
    segments?: boolean | Route$segmentsArgs<ExtArgs>
    tripLines?: boolean | Route$tripLinesArgs<ExtArgs>
    _count?: boolean | RouteCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RouteIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    event?: boolean | EventDefaultArgs<ExtArgs>
    transportGroup?: boolean | TransportGroupDefaultArgs<ExtArgs>
    bus?: boolean | Route$busArgs<ExtArgs>
    origin?: boolean | DestinationDefaultArgs<ExtArgs>
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
  }
  export type RouteIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    event?: boolean | EventDefaultArgs<ExtArgs>
    transportGroup?: boolean | TransportGroupDefaultArgs<ExtArgs>
    bus?: boolean | Route$busArgs<ExtArgs>
    origin?: boolean | DestinationDefaultArgs<ExtArgs>
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
  }

  export type $RoutePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Route"
    objects: {
      event: Prisma.$EventPayload<ExtArgs>
      transportGroup: Prisma.$TransportGroupPayload<ExtArgs>
      bus: Prisma.$BusPayload<ExtArgs> | null
      origin: Prisma.$DestinationPayload<ExtArgs>
      destination: Prisma.$DestinationPayload<ExtArgs>
      segments: Prisma.$BookingSegmentPayload<ExtArgs>[]
      tripLines: Prisma.$RouteTripLinePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      eventId: number
      originId: number
      destinationId: number
      transportGroupId: number
      capacityTotal: number
      capacityUsed: number
      quota: number
      busId: number | null
      price: Prisma.Decimal
      duration: number | null
      departureDate: Date | null
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["route"]>
    composites: {}
  }

  type RouteGetPayload<S extends boolean | null | undefined | RouteDefaultArgs> = $Result.GetResult<Prisma.$RoutePayload, S>

  type RouteCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RouteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RouteCountAggregateInputType | true
    }

  export interface RouteDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Route'], meta: { name: 'Route' } }
    /**
     * Find zero or one Route that matches the filter.
     * @param {RouteFindUniqueArgs} args - Arguments to find a Route
     * @example
     * // Get one Route
     * const route = await prisma.route.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RouteFindUniqueArgs>(args: SelectSubset<T, RouteFindUniqueArgs<ExtArgs>>): Prisma__RouteClient<$Result.GetResult<Prisma.$RoutePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Route that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RouteFindUniqueOrThrowArgs} args - Arguments to find a Route
     * @example
     * // Get one Route
     * const route = await prisma.route.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RouteFindUniqueOrThrowArgs>(args: SelectSubset<T, RouteFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RouteClient<$Result.GetResult<Prisma.$RoutePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Route that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RouteFindFirstArgs} args - Arguments to find a Route
     * @example
     * // Get one Route
     * const route = await prisma.route.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RouteFindFirstArgs>(args?: SelectSubset<T, RouteFindFirstArgs<ExtArgs>>): Prisma__RouteClient<$Result.GetResult<Prisma.$RoutePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Route that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RouteFindFirstOrThrowArgs} args - Arguments to find a Route
     * @example
     * // Get one Route
     * const route = await prisma.route.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RouteFindFirstOrThrowArgs>(args?: SelectSubset<T, RouteFindFirstOrThrowArgs<ExtArgs>>): Prisma__RouteClient<$Result.GetResult<Prisma.$RoutePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Routes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RouteFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Routes
     * const routes = await prisma.route.findMany()
     * 
     * // Get first 10 Routes
     * const routes = await prisma.route.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const routeWithIdOnly = await prisma.route.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RouteFindManyArgs>(args?: SelectSubset<T, RouteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoutePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Route.
     * @param {RouteCreateArgs} args - Arguments to create a Route.
     * @example
     * // Create one Route
     * const Route = await prisma.route.create({
     *   data: {
     *     // ... data to create a Route
     *   }
     * })
     * 
     */
    create<T extends RouteCreateArgs>(args: SelectSubset<T, RouteCreateArgs<ExtArgs>>): Prisma__RouteClient<$Result.GetResult<Prisma.$RoutePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Routes.
     * @param {RouteCreateManyArgs} args - Arguments to create many Routes.
     * @example
     * // Create many Routes
     * const route = await prisma.route.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RouteCreateManyArgs>(args?: SelectSubset<T, RouteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Routes and returns the data saved in the database.
     * @param {RouteCreateManyAndReturnArgs} args - Arguments to create many Routes.
     * @example
     * // Create many Routes
     * const route = await prisma.route.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Routes and only return the `id`
     * const routeWithIdOnly = await prisma.route.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RouteCreateManyAndReturnArgs>(args?: SelectSubset<T, RouteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoutePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Route.
     * @param {RouteDeleteArgs} args - Arguments to delete one Route.
     * @example
     * // Delete one Route
     * const Route = await prisma.route.delete({
     *   where: {
     *     // ... filter to delete one Route
     *   }
     * })
     * 
     */
    delete<T extends RouteDeleteArgs>(args: SelectSubset<T, RouteDeleteArgs<ExtArgs>>): Prisma__RouteClient<$Result.GetResult<Prisma.$RoutePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Route.
     * @param {RouteUpdateArgs} args - Arguments to update one Route.
     * @example
     * // Update one Route
     * const route = await prisma.route.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RouteUpdateArgs>(args: SelectSubset<T, RouteUpdateArgs<ExtArgs>>): Prisma__RouteClient<$Result.GetResult<Prisma.$RoutePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Routes.
     * @param {RouteDeleteManyArgs} args - Arguments to filter Routes to delete.
     * @example
     * // Delete a few Routes
     * const { count } = await prisma.route.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RouteDeleteManyArgs>(args?: SelectSubset<T, RouteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Routes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RouteUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Routes
     * const route = await prisma.route.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RouteUpdateManyArgs>(args: SelectSubset<T, RouteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Routes and returns the data updated in the database.
     * @param {RouteUpdateManyAndReturnArgs} args - Arguments to update many Routes.
     * @example
     * // Update many Routes
     * const route = await prisma.route.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Routes and only return the `id`
     * const routeWithIdOnly = await prisma.route.updateManyAndReturn({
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
    updateManyAndReturn<T extends RouteUpdateManyAndReturnArgs>(args: SelectSubset<T, RouteUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoutePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Route.
     * @param {RouteUpsertArgs} args - Arguments to update or create a Route.
     * @example
     * // Update or create a Route
     * const route = await prisma.route.upsert({
     *   create: {
     *     // ... data to create a Route
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Route we want to update
     *   }
     * })
     */
    upsert<T extends RouteUpsertArgs>(args: SelectSubset<T, RouteUpsertArgs<ExtArgs>>): Prisma__RouteClient<$Result.GetResult<Prisma.$RoutePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Routes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RouteCountArgs} args - Arguments to filter Routes to count.
     * @example
     * // Count the number of Routes
     * const count = await prisma.route.count({
     *   where: {
     *     // ... the filter for the Routes we want to count
     *   }
     * })
    **/
    count<T extends RouteCountArgs>(
      args?: Subset<T, RouteCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RouteCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Route.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RouteAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RouteAggregateArgs>(args: Subset<T, RouteAggregateArgs>): Prisma.PrismaPromise<GetRouteAggregateType<T>>

    /**
     * Group by Route.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RouteGroupByArgs} args - Group by arguments.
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
      T extends RouteGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RouteGroupByArgs['orderBy'] }
        : { orderBy?: RouteGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, RouteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRouteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Route model
   */
  readonly fields: RouteFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Route.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RouteClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    event<T extends EventDefaultArgs<ExtArgs> = {}>(args?: Subset<T, EventDefaultArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    transportGroup<T extends TransportGroupDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TransportGroupDefaultArgs<ExtArgs>>): Prisma__TransportGroupClient<$Result.GetResult<Prisma.$TransportGroupPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    bus<T extends Route$busArgs<ExtArgs> = {}>(args?: Subset<T, Route$busArgs<ExtArgs>>): Prisma__BusClient<$Result.GetResult<Prisma.$BusPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    origin<T extends DestinationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DestinationDefaultArgs<ExtArgs>>): Prisma__DestinationClient<$Result.GetResult<Prisma.$DestinationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    destination<T extends DestinationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DestinationDefaultArgs<ExtArgs>>): Prisma__DestinationClient<$Result.GetResult<Prisma.$DestinationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    segments<T extends Route$segmentsArgs<ExtArgs> = {}>(args?: Subset<T, Route$segmentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BookingSegmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    tripLines<T extends Route$tripLinesArgs<ExtArgs> = {}>(args?: Subset<T, Route$tripLinesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RouteTripLinePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Route model
   */
  interface RouteFieldRefs {
    readonly id: FieldRef<"Route", 'Int'>
    readonly eventId: FieldRef<"Route", 'Int'>
    readonly originId: FieldRef<"Route", 'Int'>
    readonly destinationId: FieldRef<"Route", 'Int'>
    readonly transportGroupId: FieldRef<"Route", 'Int'>
    readonly capacityTotal: FieldRef<"Route", 'Int'>
    readonly capacityUsed: FieldRef<"Route", 'Int'>
    readonly quota: FieldRef<"Route", 'Int'>
    readonly busId: FieldRef<"Route", 'Int'>
    readonly price: FieldRef<"Route", 'Decimal'>
    readonly duration: FieldRef<"Route", 'Int'>
    readonly departureDate: FieldRef<"Route", 'DateTime'>
    readonly isActive: FieldRef<"Route", 'Boolean'>
    readonly createdAt: FieldRef<"Route", 'DateTime'>
    readonly updatedAt: FieldRef<"Route", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Route findUnique
   */
  export type RouteFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Route
     */
    select?: RouteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Route
     */
    omit?: RouteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteInclude<ExtArgs> | null
    /**
     * Filter, which Route to fetch.
     */
    where: RouteWhereUniqueInput
  }

  /**
   * Route findUniqueOrThrow
   */
  export type RouteFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Route
     */
    select?: RouteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Route
     */
    omit?: RouteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteInclude<ExtArgs> | null
    /**
     * Filter, which Route to fetch.
     */
    where: RouteWhereUniqueInput
  }

  /**
   * Route findFirst
   */
  export type RouteFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Route
     */
    select?: RouteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Route
     */
    omit?: RouteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteInclude<ExtArgs> | null
    /**
     * Filter, which Route to fetch.
     */
    where?: RouteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Routes to fetch.
     */
    orderBy?: RouteOrderByWithRelationInput | RouteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Routes.
     */
    cursor?: RouteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Routes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Routes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Routes.
     */
    distinct?: RouteScalarFieldEnum | RouteScalarFieldEnum[]
  }

  /**
   * Route findFirstOrThrow
   */
  export type RouteFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Route
     */
    select?: RouteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Route
     */
    omit?: RouteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteInclude<ExtArgs> | null
    /**
     * Filter, which Route to fetch.
     */
    where?: RouteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Routes to fetch.
     */
    orderBy?: RouteOrderByWithRelationInput | RouteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Routes.
     */
    cursor?: RouteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Routes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Routes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Routes.
     */
    distinct?: RouteScalarFieldEnum | RouteScalarFieldEnum[]
  }

  /**
   * Route findMany
   */
  export type RouteFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Route
     */
    select?: RouteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Route
     */
    omit?: RouteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteInclude<ExtArgs> | null
    /**
     * Filter, which Routes to fetch.
     */
    where?: RouteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Routes to fetch.
     */
    orderBy?: RouteOrderByWithRelationInput | RouteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Routes.
     */
    cursor?: RouteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Routes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Routes.
     */
    skip?: number
    distinct?: RouteScalarFieldEnum | RouteScalarFieldEnum[]
  }

  /**
   * Route create
   */
  export type RouteCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Route
     */
    select?: RouteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Route
     */
    omit?: RouteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteInclude<ExtArgs> | null
    /**
     * The data needed to create a Route.
     */
    data: XOR<RouteCreateInput, RouteUncheckedCreateInput>
  }

  /**
   * Route createMany
   */
  export type RouteCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Routes.
     */
    data: RouteCreateManyInput | RouteCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Route createManyAndReturn
   */
  export type RouteCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Route
     */
    select?: RouteSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Route
     */
    omit?: RouteOmit<ExtArgs> | null
    /**
     * The data used to create many Routes.
     */
    data: RouteCreateManyInput | RouteCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Route update
   */
  export type RouteUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Route
     */
    select?: RouteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Route
     */
    omit?: RouteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteInclude<ExtArgs> | null
    /**
     * The data needed to update a Route.
     */
    data: XOR<RouteUpdateInput, RouteUncheckedUpdateInput>
    /**
     * Choose, which Route to update.
     */
    where: RouteWhereUniqueInput
  }

  /**
   * Route updateMany
   */
  export type RouteUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Routes.
     */
    data: XOR<RouteUpdateManyMutationInput, RouteUncheckedUpdateManyInput>
    /**
     * Filter which Routes to update
     */
    where?: RouteWhereInput
    /**
     * Limit how many Routes to update.
     */
    limit?: number
  }

  /**
   * Route updateManyAndReturn
   */
  export type RouteUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Route
     */
    select?: RouteSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Route
     */
    omit?: RouteOmit<ExtArgs> | null
    /**
     * The data used to update Routes.
     */
    data: XOR<RouteUpdateManyMutationInput, RouteUncheckedUpdateManyInput>
    /**
     * Filter which Routes to update
     */
    where?: RouteWhereInput
    /**
     * Limit how many Routes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Route upsert
   */
  export type RouteUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Route
     */
    select?: RouteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Route
     */
    omit?: RouteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteInclude<ExtArgs> | null
    /**
     * The filter to search for the Route to update in case it exists.
     */
    where: RouteWhereUniqueInput
    /**
     * In case the Route found by the `where` argument doesn't exist, create a new Route with this data.
     */
    create: XOR<RouteCreateInput, RouteUncheckedCreateInput>
    /**
     * In case the Route was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RouteUpdateInput, RouteUncheckedUpdateInput>
  }

  /**
   * Route delete
   */
  export type RouteDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Route
     */
    select?: RouteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Route
     */
    omit?: RouteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteInclude<ExtArgs> | null
    /**
     * Filter which Route to delete.
     */
    where: RouteWhereUniqueInput
  }

  /**
   * Route deleteMany
   */
  export type RouteDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Routes to delete
     */
    where?: RouteWhereInput
    /**
     * Limit how many Routes to delete.
     */
    limit?: number
  }

  /**
   * Route.bus
   */
  export type Route$busArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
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
   * Route.segments
   */
  export type Route$segmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSegment
     */
    select?: BookingSegmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSegment
     */
    omit?: BookingSegmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingSegmentInclude<ExtArgs> | null
    where?: BookingSegmentWhereInput
    orderBy?: BookingSegmentOrderByWithRelationInput | BookingSegmentOrderByWithRelationInput[]
    cursor?: BookingSegmentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BookingSegmentScalarFieldEnum | BookingSegmentScalarFieldEnum[]
  }

  /**
   * Route.tripLines
   */
  export type Route$tripLinesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RouteTripLine
     */
    select?: RouteTripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RouteTripLine
     */
    omit?: RouteTripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteTripLineInclude<ExtArgs> | null
    where?: RouteTripLineWhereInput
    orderBy?: RouteTripLineOrderByWithRelationInput | RouteTripLineOrderByWithRelationInput[]
    cursor?: RouteTripLineWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RouteTripLineScalarFieldEnum | RouteTripLineScalarFieldEnum[]
  }

  /**
   * Route without action
   */
  export type RouteDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Route
     */
    select?: RouteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Route
     */
    omit?: RouteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteInclude<ExtArgs> | null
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
    bookingType: $Enums.BookingType | null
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
    bookingType: $Enums.BookingType | null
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
    bookingType: number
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
    bookingType?: true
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
    bookingType?: true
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
    bookingType?: true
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
    bookingType: $Enums.BookingType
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
    bookingType?: boolean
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
    segments?: boolean | Registrant$segmentsArgs<ExtArgs>
    waitingListEntry?: boolean | Registrant$waitingListEntryArgs<ExtArgs>
    _count?: boolean | RegistrantCountOutputTypeDefaultArgs<ExtArgs>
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
    bookingType?: boolean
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
    bookingType?: boolean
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
    bookingType?: boolean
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

  export type RegistrantOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nik" | "eventId" | "nama" | "phone" | "email" | "asal" | "tujuan" | "status" | "bookingType" | "createdAt" | "updatedAt" | "ktpUrl" | "busId" | "bookingCode" | "alamat_saat_ini" | "hubungan" | "parentId" | "tanggal_lahir" | "tempat_lahir" | "seatNumber" | "ticketCode" | "jenisKelamin" | "rejectionReason", ExtArgs["result"]["registrant"]>
  export type RegistrantInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    bus?: boolean | Registrant$busArgs<ExtArgs>
    event?: boolean | EventDefaultArgs<ExtArgs>
    segments?: boolean | Registrant$segmentsArgs<ExtArgs>
    waitingListEntry?: boolean | Registrant$waitingListEntryArgs<ExtArgs>
    _count?: boolean | RegistrantCountOutputTypeDefaultArgs<ExtArgs>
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
      segments: Prisma.$BookingSegmentPayload<ExtArgs>[]
      waitingListEntry: Prisma.$WaitingListPayload<ExtArgs> | null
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
      bookingType: $Enums.BookingType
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
    segments<T extends Registrant$segmentsArgs<ExtArgs> = {}>(args?: Subset<T, Registrant$segmentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BookingSegmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    waitingListEntry<T extends Registrant$waitingListEntryArgs<ExtArgs> = {}>(args?: Subset<T, Registrant$waitingListEntryArgs<ExtArgs>>): Prisma__WaitingListClient<$Result.GetResult<Prisma.$WaitingListPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
    readonly bookingType: FieldRef<"Registrant", 'BookingType'>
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
   * Registrant.segments
   */
  export type Registrant$segmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSegment
     */
    select?: BookingSegmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSegment
     */
    omit?: BookingSegmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingSegmentInclude<ExtArgs> | null
    where?: BookingSegmentWhereInput
    orderBy?: BookingSegmentOrderByWithRelationInput | BookingSegmentOrderByWithRelationInput[]
    cursor?: BookingSegmentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BookingSegmentScalarFieldEnum | BookingSegmentScalarFieldEnum[]
  }

  /**
   * Registrant.waitingListEntry
   */
  export type Registrant$waitingListEntryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaitingList
     */
    select?: WaitingListSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaitingList
     */
    omit?: WaitingListOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaitingListInclude<ExtArgs> | null
    where?: WaitingListWhereInput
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
   * Model BookingSegment
   */

  export type AggregateBookingSegment = {
    _count: BookingSegmentCountAggregateOutputType | null
    _avg: BookingSegmentAvgAggregateOutputType | null
    _sum: BookingSegmentSumAggregateOutputType | null
    _min: BookingSegmentMinAggregateOutputType | null
    _max: BookingSegmentMaxAggregateOutputType | null
  }

  export type BookingSegmentAvgAggregateOutputType = {
    routeId: number | null
    sequence: number | null
  }

  export type BookingSegmentSumAggregateOutputType = {
    routeId: number | null
    sequence: number | null
  }

  export type BookingSegmentMinAggregateOutputType = {
    id: string | null
    registrantId: string | null
    routeId: number | null
    sequence: number | null
  }

  export type BookingSegmentMaxAggregateOutputType = {
    id: string | null
    registrantId: string | null
    routeId: number | null
    sequence: number | null
  }

  export type BookingSegmentCountAggregateOutputType = {
    id: number
    registrantId: number
    routeId: number
    sequence: number
    _all: number
  }


  export type BookingSegmentAvgAggregateInputType = {
    routeId?: true
    sequence?: true
  }

  export type BookingSegmentSumAggregateInputType = {
    routeId?: true
    sequence?: true
  }

  export type BookingSegmentMinAggregateInputType = {
    id?: true
    registrantId?: true
    routeId?: true
    sequence?: true
  }

  export type BookingSegmentMaxAggregateInputType = {
    id?: true
    registrantId?: true
    routeId?: true
    sequence?: true
  }

  export type BookingSegmentCountAggregateInputType = {
    id?: true
    registrantId?: true
    routeId?: true
    sequence?: true
    _all?: true
  }

  export type BookingSegmentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BookingSegment to aggregate.
     */
    where?: BookingSegmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BookingSegments to fetch.
     */
    orderBy?: BookingSegmentOrderByWithRelationInput | BookingSegmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BookingSegmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BookingSegments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BookingSegments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BookingSegments
    **/
    _count?: true | BookingSegmentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BookingSegmentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BookingSegmentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BookingSegmentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BookingSegmentMaxAggregateInputType
  }

  export type GetBookingSegmentAggregateType<T extends BookingSegmentAggregateArgs> = {
        [P in keyof T & keyof AggregateBookingSegment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBookingSegment[P]>
      : GetScalarType<T[P], AggregateBookingSegment[P]>
  }




  export type BookingSegmentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BookingSegmentWhereInput
    orderBy?: BookingSegmentOrderByWithAggregationInput | BookingSegmentOrderByWithAggregationInput[]
    by: BookingSegmentScalarFieldEnum[] | BookingSegmentScalarFieldEnum
    having?: BookingSegmentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BookingSegmentCountAggregateInputType | true
    _avg?: BookingSegmentAvgAggregateInputType
    _sum?: BookingSegmentSumAggregateInputType
    _min?: BookingSegmentMinAggregateInputType
    _max?: BookingSegmentMaxAggregateInputType
  }

  export type BookingSegmentGroupByOutputType = {
    id: string
    registrantId: string
    routeId: number
    sequence: number
    _count: BookingSegmentCountAggregateOutputType | null
    _avg: BookingSegmentAvgAggregateOutputType | null
    _sum: BookingSegmentSumAggregateOutputType | null
    _min: BookingSegmentMinAggregateOutputType | null
    _max: BookingSegmentMaxAggregateOutputType | null
  }

  type GetBookingSegmentGroupByPayload<T extends BookingSegmentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BookingSegmentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BookingSegmentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BookingSegmentGroupByOutputType[P]>
            : GetScalarType<T[P], BookingSegmentGroupByOutputType[P]>
        }
      >
    >


  export type BookingSegmentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    registrantId?: boolean
    routeId?: boolean
    sequence?: boolean
    registrant?: boolean | RegistrantDefaultArgs<ExtArgs>
    route?: boolean | RouteDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bookingSegment"]>

  export type BookingSegmentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    registrantId?: boolean
    routeId?: boolean
    sequence?: boolean
    registrant?: boolean | RegistrantDefaultArgs<ExtArgs>
    route?: boolean | RouteDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bookingSegment"]>

  export type BookingSegmentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    registrantId?: boolean
    routeId?: boolean
    sequence?: boolean
    registrant?: boolean | RegistrantDefaultArgs<ExtArgs>
    route?: boolean | RouteDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bookingSegment"]>

  export type BookingSegmentSelectScalar = {
    id?: boolean
    registrantId?: boolean
    routeId?: boolean
    sequence?: boolean
  }

  export type BookingSegmentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "registrantId" | "routeId" | "sequence", ExtArgs["result"]["bookingSegment"]>
  export type BookingSegmentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    registrant?: boolean | RegistrantDefaultArgs<ExtArgs>
    route?: boolean | RouteDefaultArgs<ExtArgs>
  }
  export type BookingSegmentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    registrant?: boolean | RegistrantDefaultArgs<ExtArgs>
    route?: boolean | RouteDefaultArgs<ExtArgs>
  }
  export type BookingSegmentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    registrant?: boolean | RegistrantDefaultArgs<ExtArgs>
    route?: boolean | RouteDefaultArgs<ExtArgs>
  }

  export type $BookingSegmentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BookingSegment"
    objects: {
      registrant: Prisma.$RegistrantPayload<ExtArgs>
      route: Prisma.$RoutePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      registrantId: string
      routeId: number
      sequence: number
    }, ExtArgs["result"]["bookingSegment"]>
    composites: {}
  }

  type BookingSegmentGetPayload<S extends boolean | null | undefined | BookingSegmentDefaultArgs> = $Result.GetResult<Prisma.$BookingSegmentPayload, S>

  type BookingSegmentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BookingSegmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BookingSegmentCountAggregateInputType | true
    }

  export interface BookingSegmentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BookingSegment'], meta: { name: 'BookingSegment' } }
    /**
     * Find zero or one BookingSegment that matches the filter.
     * @param {BookingSegmentFindUniqueArgs} args - Arguments to find a BookingSegment
     * @example
     * // Get one BookingSegment
     * const bookingSegment = await prisma.bookingSegment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BookingSegmentFindUniqueArgs>(args: SelectSubset<T, BookingSegmentFindUniqueArgs<ExtArgs>>): Prisma__BookingSegmentClient<$Result.GetResult<Prisma.$BookingSegmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one BookingSegment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BookingSegmentFindUniqueOrThrowArgs} args - Arguments to find a BookingSegment
     * @example
     * // Get one BookingSegment
     * const bookingSegment = await prisma.bookingSegment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BookingSegmentFindUniqueOrThrowArgs>(args: SelectSubset<T, BookingSegmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BookingSegmentClient<$Result.GetResult<Prisma.$BookingSegmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BookingSegment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingSegmentFindFirstArgs} args - Arguments to find a BookingSegment
     * @example
     * // Get one BookingSegment
     * const bookingSegment = await prisma.bookingSegment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BookingSegmentFindFirstArgs>(args?: SelectSubset<T, BookingSegmentFindFirstArgs<ExtArgs>>): Prisma__BookingSegmentClient<$Result.GetResult<Prisma.$BookingSegmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BookingSegment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingSegmentFindFirstOrThrowArgs} args - Arguments to find a BookingSegment
     * @example
     * // Get one BookingSegment
     * const bookingSegment = await prisma.bookingSegment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BookingSegmentFindFirstOrThrowArgs>(args?: SelectSubset<T, BookingSegmentFindFirstOrThrowArgs<ExtArgs>>): Prisma__BookingSegmentClient<$Result.GetResult<Prisma.$BookingSegmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more BookingSegments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingSegmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BookingSegments
     * const bookingSegments = await prisma.bookingSegment.findMany()
     * 
     * // Get first 10 BookingSegments
     * const bookingSegments = await prisma.bookingSegment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const bookingSegmentWithIdOnly = await prisma.bookingSegment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BookingSegmentFindManyArgs>(args?: SelectSubset<T, BookingSegmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BookingSegmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a BookingSegment.
     * @param {BookingSegmentCreateArgs} args - Arguments to create a BookingSegment.
     * @example
     * // Create one BookingSegment
     * const BookingSegment = await prisma.bookingSegment.create({
     *   data: {
     *     // ... data to create a BookingSegment
     *   }
     * })
     * 
     */
    create<T extends BookingSegmentCreateArgs>(args: SelectSubset<T, BookingSegmentCreateArgs<ExtArgs>>): Prisma__BookingSegmentClient<$Result.GetResult<Prisma.$BookingSegmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many BookingSegments.
     * @param {BookingSegmentCreateManyArgs} args - Arguments to create many BookingSegments.
     * @example
     * // Create many BookingSegments
     * const bookingSegment = await prisma.bookingSegment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BookingSegmentCreateManyArgs>(args?: SelectSubset<T, BookingSegmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BookingSegments and returns the data saved in the database.
     * @param {BookingSegmentCreateManyAndReturnArgs} args - Arguments to create many BookingSegments.
     * @example
     * // Create many BookingSegments
     * const bookingSegment = await prisma.bookingSegment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BookingSegments and only return the `id`
     * const bookingSegmentWithIdOnly = await prisma.bookingSegment.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BookingSegmentCreateManyAndReturnArgs>(args?: SelectSubset<T, BookingSegmentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BookingSegmentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a BookingSegment.
     * @param {BookingSegmentDeleteArgs} args - Arguments to delete one BookingSegment.
     * @example
     * // Delete one BookingSegment
     * const BookingSegment = await prisma.bookingSegment.delete({
     *   where: {
     *     // ... filter to delete one BookingSegment
     *   }
     * })
     * 
     */
    delete<T extends BookingSegmentDeleteArgs>(args: SelectSubset<T, BookingSegmentDeleteArgs<ExtArgs>>): Prisma__BookingSegmentClient<$Result.GetResult<Prisma.$BookingSegmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one BookingSegment.
     * @param {BookingSegmentUpdateArgs} args - Arguments to update one BookingSegment.
     * @example
     * // Update one BookingSegment
     * const bookingSegment = await prisma.bookingSegment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BookingSegmentUpdateArgs>(args: SelectSubset<T, BookingSegmentUpdateArgs<ExtArgs>>): Prisma__BookingSegmentClient<$Result.GetResult<Prisma.$BookingSegmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more BookingSegments.
     * @param {BookingSegmentDeleteManyArgs} args - Arguments to filter BookingSegments to delete.
     * @example
     * // Delete a few BookingSegments
     * const { count } = await prisma.bookingSegment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BookingSegmentDeleteManyArgs>(args?: SelectSubset<T, BookingSegmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BookingSegments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingSegmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BookingSegments
     * const bookingSegment = await prisma.bookingSegment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BookingSegmentUpdateManyArgs>(args: SelectSubset<T, BookingSegmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BookingSegments and returns the data updated in the database.
     * @param {BookingSegmentUpdateManyAndReturnArgs} args - Arguments to update many BookingSegments.
     * @example
     * // Update many BookingSegments
     * const bookingSegment = await prisma.bookingSegment.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more BookingSegments and only return the `id`
     * const bookingSegmentWithIdOnly = await prisma.bookingSegment.updateManyAndReturn({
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
    updateManyAndReturn<T extends BookingSegmentUpdateManyAndReturnArgs>(args: SelectSubset<T, BookingSegmentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BookingSegmentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one BookingSegment.
     * @param {BookingSegmentUpsertArgs} args - Arguments to update or create a BookingSegment.
     * @example
     * // Update or create a BookingSegment
     * const bookingSegment = await prisma.bookingSegment.upsert({
     *   create: {
     *     // ... data to create a BookingSegment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BookingSegment we want to update
     *   }
     * })
     */
    upsert<T extends BookingSegmentUpsertArgs>(args: SelectSubset<T, BookingSegmentUpsertArgs<ExtArgs>>): Prisma__BookingSegmentClient<$Result.GetResult<Prisma.$BookingSegmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of BookingSegments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingSegmentCountArgs} args - Arguments to filter BookingSegments to count.
     * @example
     * // Count the number of BookingSegments
     * const count = await prisma.bookingSegment.count({
     *   where: {
     *     // ... the filter for the BookingSegments we want to count
     *   }
     * })
    **/
    count<T extends BookingSegmentCountArgs>(
      args?: Subset<T, BookingSegmentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BookingSegmentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BookingSegment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingSegmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends BookingSegmentAggregateArgs>(args: Subset<T, BookingSegmentAggregateArgs>): Prisma.PrismaPromise<GetBookingSegmentAggregateType<T>>

    /**
     * Group by BookingSegment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingSegmentGroupByArgs} args - Group by arguments.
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
      T extends BookingSegmentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BookingSegmentGroupByArgs['orderBy'] }
        : { orderBy?: BookingSegmentGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, BookingSegmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBookingSegmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BookingSegment model
   */
  readonly fields: BookingSegmentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BookingSegment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BookingSegmentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    registrant<T extends RegistrantDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RegistrantDefaultArgs<ExtArgs>>): Prisma__RegistrantClient<$Result.GetResult<Prisma.$RegistrantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    route<T extends RouteDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RouteDefaultArgs<ExtArgs>>): Prisma__RouteClient<$Result.GetResult<Prisma.$RoutePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the BookingSegment model
   */
  interface BookingSegmentFieldRefs {
    readonly id: FieldRef<"BookingSegment", 'String'>
    readonly registrantId: FieldRef<"BookingSegment", 'String'>
    readonly routeId: FieldRef<"BookingSegment", 'Int'>
    readonly sequence: FieldRef<"BookingSegment", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * BookingSegment findUnique
   */
  export type BookingSegmentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSegment
     */
    select?: BookingSegmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSegment
     */
    omit?: BookingSegmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingSegmentInclude<ExtArgs> | null
    /**
     * Filter, which BookingSegment to fetch.
     */
    where: BookingSegmentWhereUniqueInput
  }

  /**
   * BookingSegment findUniqueOrThrow
   */
  export type BookingSegmentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSegment
     */
    select?: BookingSegmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSegment
     */
    omit?: BookingSegmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingSegmentInclude<ExtArgs> | null
    /**
     * Filter, which BookingSegment to fetch.
     */
    where: BookingSegmentWhereUniqueInput
  }

  /**
   * BookingSegment findFirst
   */
  export type BookingSegmentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSegment
     */
    select?: BookingSegmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSegment
     */
    omit?: BookingSegmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingSegmentInclude<ExtArgs> | null
    /**
     * Filter, which BookingSegment to fetch.
     */
    where?: BookingSegmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BookingSegments to fetch.
     */
    orderBy?: BookingSegmentOrderByWithRelationInput | BookingSegmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BookingSegments.
     */
    cursor?: BookingSegmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BookingSegments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BookingSegments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BookingSegments.
     */
    distinct?: BookingSegmentScalarFieldEnum | BookingSegmentScalarFieldEnum[]
  }

  /**
   * BookingSegment findFirstOrThrow
   */
  export type BookingSegmentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSegment
     */
    select?: BookingSegmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSegment
     */
    omit?: BookingSegmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingSegmentInclude<ExtArgs> | null
    /**
     * Filter, which BookingSegment to fetch.
     */
    where?: BookingSegmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BookingSegments to fetch.
     */
    orderBy?: BookingSegmentOrderByWithRelationInput | BookingSegmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BookingSegments.
     */
    cursor?: BookingSegmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BookingSegments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BookingSegments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BookingSegments.
     */
    distinct?: BookingSegmentScalarFieldEnum | BookingSegmentScalarFieldEnum[]
  }

  /**
   * BookingSegment findMany
   */
  export type BookingSegmentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSegment
     */
    select?: BookingSegmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSegment
     */
    omit?: BookingSegmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingSegmentInclude<ExtArgs> | null
    /**
     * Filter, which BookingSegments to fetch.
     */
    where?: BookingSegmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BookingSegments to fetch.
     */
    orderBy?: BookingSegmentOrderByWithRelationInput | BookingSegmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BookingSegments.
     */
    cursor?: BookingSegmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BookingSegments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BookingSegments.
     */
    skip?: number
    distinct?: BookingSegmentScalarFieldEnum | BookingSegmentScalarFieldEnum[]
  }

  /**
   * BookingSegment create
   */
  export type BookingSegmentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSegment
     */
    select?: BookingSegmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSegment
     */
    omit?: BookingSegmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingSegmentInclude<ExtArgs> | null
    /**
     * The data needed to create a BookingSegment.
     */
    data: XOR<BookingSegmentCreateInput, BookingSegmentUncheckedCreateInput>
  }

  /**
   * BookingSegment createMany
   */
  export type BookingSegmentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BookingSegments.
     */
    data: BookingSegmentCreateManyInput | BookingSegmentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BookingSegment createManyAndReturn
   */
  export type BookingSegmentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSegment
     */
    select?: BookingSegmentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSegment
     */
    omit?: BookingSegmentOmit<ExtArgs> | null
    /**
     * The data used to create many BookingSegments.
     */
    data: BookingSegmentCreateManyInput | BookingSegmentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingSegmentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * BookingSegment update
   */
  export type BookingSegmentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSegment
     */
    select?: BookingSegmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSegment
     */
    omit?: BookingSegmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingSegmentInclude<ExtArgs> | null
    /**
     * The data needed to update a BookingSegment.
     */
    data: XOR<BookingSegmentUpdateInput, BookingSegmentUncheckedUpdateInput>
    /**
     * Choose, which BookingSegment to update.
     */
    where: BookingSegmentWhereUniqueInput
  }

  /**
   * BookingSegment updateMany
   */
  export type BookingSegmentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BookingSegments.
     */
    data: XOR<BookingSegmentUpdateManyMutationInput, BookingSegmentUncheckedUpdateManyInput>
    /**
     * Filter which BookingSegments to update
     */
    where?: BookingSegmentWhereInput
    /**
     * Limit how many BookingSegments to update.
     */
    limit?: number
  }

  /**
   * BookingSegment updateManyAndReturn
   */
  export type BookingSegmentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSegment
     */
    select?: BookingSegmentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSegment
     */
    omit?: BookingSegmentOmit<ExtArgs> | null
    /**
     * The data used to update BookingSegments.
     */
    data: XOR<BookingSegmentUpdateManyMutationInput, BookingSegmentUncheckedUpdateManyInput>
    /**
     * Filter which BookingSegments to update
     */
    where?: BookingSegmentWhereInput
    /**
     * Limit how many BookingSegments to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingSegmentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * BookingSegment upsert
   */
  export type BookingSegmentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSegment
     */
    select?: BookingSegmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSegment
     */
    omit?: BookingSegmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingSegmentInclude<ExtArgs> | null
    /**
     * The filter to search for the BookingSegment to update in case it exists.
     */
    where: BookingSegmentWhereUniqueInput
    /**
     * In case the BookingSegment found by the `where` argument doesn't exist, create a new BookingSegment with this data.
     */
    create: XOR<BookingSegmentCreateInput, BookingSegmentUncheckedCreateInput>
    /**
     * In case the BookingSegment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BookingSegmentUpdateInput, BookingSegmentUncheckedUpdateInput>
  }

  /**
   * BookingSegment delete
   */
  export type BookingSegmentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSegment
     */
    select?: BookingSegmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSegment
     */
    omit?: BookingSegmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingSegmentInclude<ExtArgs> | null
    /**
     * Filter which BookingSegment to delete.
     */
    where: BookingSegmentWhereUniqueInput
  }

  /**
   * BookingSegment deleteMany
   */
  export type BookingSegmentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BookingSegments to delete
     */
    where?: BookingSegmentWhereInput
    /**
     * Limit how many BookingSegments to delete.
     */
    limit?: number
  }

  /**
   * BookingSegment without action
   */
  export type BookingSegmentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSegment
     */
    select?: BookingSegmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSegment
     */
    omit?: BookingSegmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingSegmentInclude<ExtArgs> | null
  }


  /**
   * Model WaitingList
   */

  export type AggregateWaitingList = {
    _count: WaitingListCountAggregateOutputType | null
    _avg: WaitingListAvgAggregateOutputType | null
    _sum: WaitingListSumAggregateOutputType | null
    _min: WaitingListMinAggregateOutputType | null
    _max: WaitingListMaxAggregateOutputType | null
  }

  export type WaitingListAvgAggregateOutputType = {
    originId: number | null
    destinationId: number | null
    eventId: number | null
    requiredRouteIds: number | null
  }

  export type WaitingListSumAggregateOutputType = {
    originId: number | null
    destinationId: number | null
    eventId: number | null
    requiredRouteIds: number[]
  }

  export type WaitingListMinAggregateOutputType = {
    id: string | null
    registrantId: string | null
    originId: number | null
    destinationId: number | null
    eventId: number | null
    status: string | null
    createdAt: Date | null
  }

  export type WaitingListMaxAggregateOutputType = {
    id: string | null
    registrantId: string | null
    originId: number | null
    destinationId: number | null
    eventId: number | null
    status: string | null
    createdAt: Date | null
  }

  export type WaitingListCountAggregateOutputType = {
    id: number
    registrantId: number
    originId: number
    destinationId: number
    eventId: number
    requiredRouteIds: number
    status: number
    createdAt: number
    _all: number
  }


  export type WaitingListAvgAggregateInputType = {
    originId?: true
    destinationId?: true
    eventId?: true
    requiredRouteIds?: true
  }

  export type WaitingListSumAggregateInputType = {
    originId?: true
    destinationId?: true
    eventId?: true
    requiredRouteIds?: true
  }

  export type WaitingListMinAggregateInputType = {
    id?: true
    registrantId?: true
    originId?: true
    destinationId?: true
    eventId?: true
    status?: true
    createdAt?: true
  }

  export type WaitingListMaxAggregateInputType = {
    id?: true
    registrantId?: true
    originId?: true
    destinationId?: true
    eventId?: true
    status?: true
    createdAt?: true
  }

  export type WaitingListCountAggregateInputType = {
    id?: true
    registrantId?: true
    originId?: true
    destinationId?: true
    eventId?: true
    requiredRouteIds?: true
    status?: true
    createdAt?: true
    _all?: true
  }

  export type WaitingListAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WaitingList to aggregate.
     */
    where?: WaitingListWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaitingLists to fetch.
     */
    orderBy?: WaitingListOrderByWithRelationInput | WaitingListOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WaitingListWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaitingLists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaitingLists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WaitingLists
    **/
    _count?: true | WaitingListCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WaitingListAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WaitingListSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WaitingListMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WaitingListMaxAggregateInputType
  }

  export type GetWaitingListAggregateType<T extends WaitingListAggregateArgs> = {
        [P in keyof T & keyof AggregateWaitingList]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWaitingList[P]>
      : GetScalarType<T[P], AggregateWaitingList[P]>
  }




  export type WaitingListGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WaitingListWhereInput
    orderBy?: WaitingListOrderByWithAggregationInput | WaitingListOrderByWithAggregationInput[]
    by: WaitingListScalarFieldEnum[] | WaitingListScalarFieldEnum
    having?: WaitingListScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WaitingListCountAggregateInputType | true
    _avg?: WaitingListAvgAggregateInputType
    _sum?: WaitingListSumAggregateInputType
    _min?: WaitingListMinAggregateInputType
    _max?: WaitingListMaxAggregateInputType
  }

  export type WaitingListGroupByOutputType = {
    id: string
    registrantId: string
    originId: number
    destinationId: number
    eventId: number
    requiredRouteIds: number[]
    status: string
    createdAt: Date
    _count: WaitingListCountAggregateOutputType | null
    _avg: WaitingListAvgAggregateOutputType | null
    _sum: WaitingListSumAggregateOutputType | null
    _min: WaitingListMinAggregateOutputType | null
    _max: WaitingListMaxAggregateOutputType | null
  }

  type GetWaitingListGroupByPayload<T extends WaitingListGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WaitingListGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WaitingListGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WaitingListGroupByOutputType[P]>
            : GetScalarType<T[P], WaitingListGroupByOutputType[P]>
        }
      >
    >


  export type WaitingListSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    registrantId?: boolean
    originId?: boolean
    destinationId?: boolean
    eventId?: boolean
    requiredRouteIds?: boolean
    status?: boolean
    createdAt?: boolean
    registrant?: boolean | RegistrantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["waitingList"]>

  export type WaitingListSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    registrantId?: boolean
    originId?: boolean
    destinationId?: boolean
    eventId?: boolean
    requiredRouteIds?: boolean
    status?: boolean
    createdAt?: boolean
    registrant?: boolean | RegistrantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["waitingList"]>

  export type WaitingListSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    registrantId?: boolean
    originId?: boolean
    destinationId?: boolean
    eventId?: boolean
    requiredRouteIds?: boolean
    status?: boolean
    createdAt?: boolean
    registrant?: boolean | RegistrantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["waitingList"]>

  export type WaitingListSelectScalar = {
    id?: boolean
    registrantId?: boolean
    originId?: boolean
    destinationId?: boolean
    eventId?: boolean
    requiredRouteIds?: boolean
    status?: boolean
    createdAt?: boolean
  }

  export type WaitingListOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "registrantId" | "originId" | "destinationId" | "eventId" | "requiredRouteIds" | "status" | "createdAt", ExtArgs["result"]["waitingList"]>
  export type WaitingListInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    registrant?: boolean | RegistrantDefaultArgs<ExtArgs>
  }
  export type WaitingListIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    registrant?: boolean | RegistrantDefaultArgs<ExtArgs>
  }
  export type WaitingListIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    registrant?: boolean | RegistrantDefaultArgs<ExtArgs>
  }

  export type $WaitingListPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WaitingList"
    objects: {
      registrant: Prisma.$RegistrantPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      registrantId: string
      originId: number
      destinationId: number
      eventId: number
      requiredRouteIds: number[]
      status: string
      createdAt: Date
    }, ExtArgs["result"]["waitingList"]>
    composites: {}
  }

  type WaitingListGetPayload<S extends boolean | null | undefined | WaitingListDefaultArgs> = $Result.GetResult<Prisma.$WaitingListPayload, S>

  type WaitingListCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WaitingListFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WaitingListCountAggregateInputType | true
    }

  export interface WaitingListDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WaitingList'], meta: { name: 'WaitingList' } }
    /**
     * Find zero or one WaitingList that matches the filter.
     * @param {WaitingListFindUniqueArgs} args - Arguments to find a WaitingList
     * @example
     * // Get one WaitingList
     * const waitingList = await prisma.waitingList.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WaitingListFindUniqueArgs>(args: SelectSubset<T, WaitingListFindUniqueArgs<ExtArgs>>): Prisma__WaitingListClient<$Result.GetResult<Prisma.$WaitingListPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WaitingList that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WaitingListFindUniqueOrThrowArgs} args - Arguments to find a WaitingList
     * @example
     * // Get one WaitingList
     * const waitingList = await prisma.waitingList.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WaitingListFindUniqueOrThrowArgs>(args: SelectSubset<T, WaitingListFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WaitingListClient<$Result.GetResult<Prisma.$WaitingListPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WaitingList that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaitingListFindFirstArgs} args - Arguments to find a WaitingList
     * @example
     * // Get one WaitingList
     * const waitingList = await prisma.waitingList.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WaitingListFindFirstArgs>(args?: SelectSubset<T, WaitingListFindFirstArgs<ExtArgs>>): Prisma__WaitingListClient<$Result.GetResult<Prisma.$WaitingListPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WaitingList that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaitingListFindFirstOrThrowArgs} args - Arguments to find a WaitingList
     * @example
     * // Get one WaitingList
     * const waitingList = await prisma.waitingList.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WaitingListFindFirstOrThrowArgs>(args?: SelectSubset<T, WaitingListFindFirstOrThrowArgs<ExtArgs>>): Prisma__WaitingListClient<$Result.GetResult<Prisma.$WaitingListPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WaitingLists that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaitingListFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WaitingLists
     * const waitingLists = await prisma.waitingList.findMany()
     * 
     * // Get first 10 WaitingLists
     * const waitingLists = await prisma.waitingList.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const waitingListWithIdOnly = await prisma.waitingList.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WaitingListFindManyArgs>(args?: SelectSubset<T, WaitingListFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaitingListPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WaitingList.
     * @param {WaitingListCreateArgs} args - Arguments to create a WaitingList.
     * @example
     * // Create one WaitingList
     * const WaitingList = await prisma.waitingList.create({
     *   data: {
     *     // ... data to create a WaitingList
     *   }
     * })
     * 
     */
    create<T extends WaitingListCreateArgs>(args: SelectSubset<T, WaitingListCreateArgs<ExtArgs>>): Prisma__WaitingListClient<$Result.GetResult<Prisma.$WaitingListPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WaitingLists.
     * @param {WaitingListCreateManyArgs} args - Arguments to create many WaitingLists.
     * @example
     * // Create many WaitingLists
     * const waitingList = await prisma.waitingList.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WaitingListCreateManyArgs>(args?: SelectSubset<T, WaitingListCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WaitingLists and returns the data saved in the database.
     * @param {WaitingListCreateManyAndReturnArgs} args - Arguments to create many WaitingLists.
     * @example
     * // Create many WaitingLists
     * const waitingList = await prisma.waitingList.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WaitingLists and only return the `id`
     * const waitingListWithIdOnly = await prisma.waitingList.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WaitingListCreateManyAndReturnArgs>(args?: SelectSubset<T, WaitingListCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaitingListPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WaitingList.
     * @param {WaitingListDeleteArgs} args - Arguments to delete one WaitingList.
     * @example
     * // Delete one WaitingList
     * const WaitingList = await prisma.waitingList.delete({
     *   where: {
     *     // ... filter to delete one WaitingList
     *   }
     * })
     * 
     */
    delete<T extends WaitingListDeleteArgs>(args: SelectSubset<T, WaitingListDeleteArgs<ExtArgs>>): Prisma__WaitingListClient<$Result.GetResult<Prisma.$WaitingListPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WaitingList.
     * @param {WaitingListUpdateArgs} args - Arguments to update one WaitingList.
     * @example
     * // Update one WaitingList
     * const waitingList = await prisma.waitingList.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WaitingListUpdateArgs>(args: SelectSubset<T, WaitingListUpdateArgs<ExtArgs>>): Prisma__WaitingListClient<$Result.GetResult<Prisma.$WaitingListPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WaitingLists.
     * @param {WaitingListDeleteManyArgs} args - Arguments to filter WaitingLists to delete.
     * @example
     * // Delete a few WaitingLists
     * const { count } = await prisma.waitingList.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WaitingListDeleteManyArgs>(args?: SelectSubset<T, WaitingListDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WaitingLists.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaitingListUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WaitingLists
     * const waitingList = await prisma.waitingList.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WaitingListUpdateManyArgs>(args: SelectSubset<T, WaitingListUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WaitingLists and returns the data updated in the database.
     * @param {WaitingListUpdateManyAndReturnArgs} args - Arguments to update many WaitingLists.
     * @example
     * // Update many WaitingLists
     * const waitingList = await prisma.waitingList.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WaitingLists and only return the `id`
     * const waitingListWithIdOnly = await prisma.waitingList.updateManyAndReturn({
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
    updateManyAndReturn<T extends WaitingListUpdateManyAndReturnArgs>(args: SelectSubset<T, WaitingListUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaitingListPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WaitingList.
     * @param {WaitingListUpsertArgs} args - Arguments to update or create a WaitingList.
     * @example
     * // Update or create a WaitingList
     * const waitingList = await prisma.waitingList.upsert({
     *   create: {
     *     // ... data to create a WaitingList
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WaitingList we want to update
     *   }
     * })
     */
    upsert<T extends WaitingListUpsertArgs>(args: SelectSubset<T, WaitingListUpsertArgs<ExtArgs>>): Prisma__WaitingListClient<$Result.GetResult<Prisma.$WaitingListPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WaitingLists.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaitingListCountArgs} args - Arguments to filter WaitingLists to count.
     * @example
     * // Count the number of WaitingLists
     * const count = await prisma.waitingList.count({
     *   where: {
     *     // ... the filter for the WaitingLists we want to count
     *   }
     * })
    **/
    count<T extends WaitingListCountArgs>(
      args?: Subset<T, WaitingListCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WaitingListCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WaitingList.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaitingListAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends WaitingListAggregateArgs>(args: Subset<T, WaitingListAggregateArgs>): Prisma.PrismaPromise<GetWaitingListAggregateType<T>>

    /**
     * Group by WaitingList.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaitingListGroupByArgs} args - Group by arguments.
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
      T extends WaitingListGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WaitingListGroupByArgs['orderBy'] }
        : { orderBy?: WaitingListGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, WaitingListGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWaitingListGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WaitingList model
   */
  readonly fields: WaitingListFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WaitingList.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WaitingListClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    registrant<T extends RegistrantDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RegistrantDefaultArgs<ExtArgs>>): Prisma__RegistrantClient<$Result.GetResult<Prisma.$RegistrantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the WaitingList model
   */
  interface WaitingListFieldRefs {
    readonly id: FieldRef<"WaitingList", 'String'>
    readonly registrantId: FieldRef<"WaitingList", 'String'>
    readonly originId: FieldRef<"WaitingList", 'Int'>
    readonly destinationId: FieldRef<"WaitingList", 'Int'>
    readonly eventId: FieldRef<"WaitingList", 'Int'>
    readonly requiredRouteIds: FieldRef<"WaitingList", 'Int[]'>
    readonly status: FieldRef<"WaitingList", 'String'>
    readonly createdAt: FieldRef<"WaitingList", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WaitingList findUnique
   */
  export type WaitingListFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaitingList
     */
    select?: WaitingListSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaitingList
     */
    omit?: WaitingListOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaitingListInclude<ExtArgs> | null
    /**
     * Filter, which WaitingList to fetch.
     */
    where: WaitingListWhereUniqueInput
  }

  /**
   * WaitingList findUniqueOrThrow
   */
  export type WaitingListFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaitingList
     */
    select?: WaitingListSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaitingList
     */
    omit?: WaitingListOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaitingListInclude<ExtArgs> | null
    /**
     * Filter, which WaitingList to fetch.
     */
    where: WaitingListWhereUniqueInput
  }

  /**
   * WaitingList findFirst
   */
  export type WaitingListFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaitingList
     */
    select?: WaitingListSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaitingList
     */
    omit?: WaitingListOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaitingListInclude<ExtArgs> | null
    /**
     * Filter, which WaitingList to fetch.
     */
    where?: WaitingListWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaitingLists to fetch.
     */
    orderBy?: WaitingListOrderByWithRelationInput | WaitingListOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WaitingLists.
     */
    cursor?: WaitingListWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaitingLists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaitingLists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WaitingLists.
     */
    distinct?: WaitingListScalarFieldEnum | WaitingListScalarFieldEnum[]
  }

  /**
   * WaitingList findFirstOrThrow
   */
  export type WaitingListFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaitingList
     */
    select?: WaitingListSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaitingList
     */
    omit?: WaitingListOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaitingListInclude<ExtArgs> | null
    /**
     * Filter, which WaitingList to fetch.
     */
    where?: WaitingListWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaitingLists to fetch.
     */
    orderBy?: WaitingListOrderByWithRelationInput | WaitingListOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WaitingLists.
     */
    cursor?: WaitingListWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaitingLists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaitingLists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WaitingLists.
     */
    distinct?: WaitingListScalarFieldEnum | WaitingListScalarFieldEnum[]
  }

  /**
   * WaitingList findMany
   */
  export type WaitingListFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaitingList
     */
    select?: WaitingListSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaitingList
     */
    omit?: WaitingListOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaitingListInclude<ExtArgs> | null
    /**
     * Filter, which WaitingLists to fetch.
     */
    where?: WaitingListWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaitingLists to fetch.
     */
    orderBy?: WaitingListOrderByWithRelationInput | WaitingListOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WaitingLists.
     */
    cursor?: WaitingListWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaitingLists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaitingLists.
     */
    skip?: number
    distinct?: WaitingListScalarFieldEnum | WaitingListScalarFieldEnum[]
  }

  /**
   * WaitingList create
   */
  export type WaitingListCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaitingList
     */
    select?: WaitingListSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaitingList
     */
    omit?: WaitingListOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaitingListInclude<ExtArgs> | null
    /**
     * The data needed to create a WaitingList.
     */
    data: XOR<WaitingListCreateInput, WaitingListUncheckedCreateInput>
  }

  /**
   * WaitingList createMany
   */
  export type WaitingListCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WaitingLists.
     */
    data: WaitingListCreateManyInput | WaitingListCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WaitingList createManyAndReturn
   */
  export type WaitingListCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaitingList
     */
    select?: WaitingListSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WaitingList
     */
    omit?: WaitingListOmit<ExtArgs> | null
    /**
     * The data used to create many WaitingLists.
     */
    data: WaitingListCreateManyInput | WaitingListCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaitingListIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * WaitingList update
   */
  export type WaitingListUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaitingList
     */
    select?: WaitingListSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaitingList
     */
    omit?: WaitingListOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaitingListInclude<ExtArgs> | null
    /**
     * The data needed to update a WaitingList.
     */
    data: XOR<WaitingListUpdateInput, WaitingListUncheckedUpdateInput>
    /**
     * Choose, which WaitingList to update.
     */
    where: WaitingListWhereUniqueInput
  }

  /**
   * WaitingList updateMany
   */
  export type WaitingListUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WaitingLists.
     */
    data: XOR<WaitingListUpdateManyMutationInput, WaitingListUncheckedUpdateManyInput>
    /**
     * Filter which WaitingLists to update
     */
    where?: WaitingListWhereInput
    /**
     * Limit how many WaitingLists to update.
     */
    limit?: number
  }

  /**
   * WaitingList updateManyAndReturn
   */
  export type WaitingListUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaitingList
     */
    select?: WaitingListSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WaitingList
     */
    omit?: WaitingListOmit<ExtArgs> | null
    /**
     * The data used to update WaitingLists.
     */
    data: XOR<WaitingListUpdateManyMutationInput, WaitingListUncheckedUpdateManyInput>
    /**
     * Filter which WaitingLists to update
     */
    where?: WaitingListWhereInput
    /**
     * Limit how many WaitingLists to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaitingListIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * WaitingList upsert
   */
  export type WaitingListUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaitingList
     */
    select?: WaitingListSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaitingList
     */
    omit?: WaitingListOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaitingListInclude<ExtArgs> | null
    /**
     * The filter to search for the WaitingList to update in case it exists.
     */
    where: WaitingListWhereUniqueInput
    /**
     * In case the WaitingList found by the `where` argument doesn't exist, create a new WaitingList with this data.
     */
    create: XOR<WaitingListCreateInput, WaitingListUncheckedCreateInput>
    /**
     * In case the WaitingList was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WaitingListUpdateInput, WaitingListUncheckedUpdateInput>
  }

  /**
   * WaitingList delete
   */
  export type WaitingListDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaitingList
     */
    select?: WaitingListSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaitingList
     */
    omit?: WaitingListOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaitingListInclude<ExtArgs> | null
    /**
     * Filter which WaitingList to delete.
     */
    where: WaitingListWhereUniqueInput
  }

  /**
   * WaitingList deleteMany
   */
  export type WaitingListDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WaitingLists to delete
     */
    where?: WaitingListWhereInput
    /**
     * Limit how many WaitingLists to delete.
     */
    limit?: number
  }

  /**
   * WaitingList without action
   */
  export type WaitingListDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaitingList
     */
    select?: WaitingListSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaitingList
     */
    omit?: WaitingListOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaitingListInclude<ExtArgs> | null
  }


  /**
   * Model TripLine
   */

  export type AggregateTripLine = {
    _count: TripLineCountAggregateOutputType | null
    _avg: TripLineAvgAggregateOutputType | null
    _sum: TripLineSumAggregateOutputType | null
    _min: TripLineMinAggregateOutputType | null
    _max: TripLineMaxAggregateOutputType | null
  }

  export type TripLineAvgAggregateOutputType = {
    id: number | null
    eventId: number | null
  }

  export type TripLineSumAggregateOutputType = {
    id: number | null
    eventId: number | null
  }

  export type TripLineMinAggregateOutputType = {
    id: number | null
    name: string | null
    eventId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TripLineMaxAggregateOutputType = {
    id: number | null
    name: string | null
    eventId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TripLineCountAggregateOutputType = {
    id: number
    name: number
    eventId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TripLineAvgAggregateInputType = {
    id?: true
    eventId?: true
  }

  export type TripLineSumAggregateInputType = {
    id?: true
    eventId?: true
  }

  export type TripLineMinAggregateInputType = {
    id?: true
    name?: true
    eventId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TripLineMaxAggregateInputType = {
    id?: true
    name?: true
    eventId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TripLineCountAggregateInputType = {
    id?: true
    name?: true
    eventId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TripLineAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TripLine to aggregate.
     */
    where?: TripLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TripLines to fetch.
     */
    orderBy?: TripLineOrderByWithRelationInput | TripLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TripLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TripLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TripLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TripLines
    **/
    _count?: true | TripLineCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TripLineAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TripLineSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TripLineMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TripLineMaxAggregateInputType
  }

  export type GetTripLineAggregateType<T extends TripLineAggregateArgs> = {
        [P in keyof T & keyof AggregateTripLine]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTripLine[P]>
      : GetScalarType<T[P], AggregateTripLine[P]>
  }




  export type TripLineGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TripLineWhereInput
    orderBy?: TripLineOrderByWithAggregationInput | TripLineOrderByWithAggregationInput[]
    by: TripLineScalarFieldEnum[] | TripLineScalarFieldEnum
    having?: TripLineScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TripLineCountAggregateInputType | true
    _avg?: TripLineAvgAggregateInputType
    _sum?: TripLineSumAggregateInputType
    _min?: TripLineMinAggregateInputType
    _max?: TripLineMaxAggregateInputType
  }

  export type TripLineGroupByOutputType = {
    id: number
    name: string
    eventId: number
    createdAt: Date
    updatedAt: Date
    _count: TripLineCountAggregateOutputType | null
    _avg: TripLineAvgAggregateOutputType | null
    _sum: TripLineSumAggregateOutputType | null
    _min: TripLineMinAggregateOutputType | null
    _max: TripLineMaxAggregateOutputType | null
  }

  type GetTripLineGroupByPayload<T extends TripLineGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TripLineGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TripLineGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TripLineGroupByOutputType[P]>
            : GetScalarType<T[P], TripLineGroupByOutputType[P]>
        }
      >
    >


  export type TripLineSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    eventId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    event?: boolean | EventDefaultArgs<ExtArgs>
    stops?: boolean | TripLine$stopsArgs<ExtArgs>
    routes?: boolean | TripLine$routesArgs<ExtArgs>
    _count?: boolean | TripLineCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tripLine"]>

  export type TripLineSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    eventId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    event?: boolean | EventDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tripLine"]>

  export type TripLineSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    eventId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    event?: boolean | EventDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tripLine"]>

  export type TripLineSelectScalar = {
    id?: boolean
    name?: boolean
    eventId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TripLineOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "eventId" | "createdAt" | "updatedAt", ExtArgs["result"]["tripLine"]>
  export type TripLineInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    event?: boolean | EventDefaultArgs<ExtArgs>
    stops?: boolean | TripLine$stopsArgs<ExtArgs>
    routes?: boolean | TripLine$routesArgs<ExtArgs>
    _count?: boolean | TripLineCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TripLineIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    event?: boolean | EventDefaultArgs<ExtArgs>
  }
  export type TripLineIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    event?: boolean | EventDefaultArgs<ExtArgs>
  }

  export type $TripLinePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TripLine"
    objects: {
      event: Prisma.$EventPayload<ExtArgs>
      stops: Prisma.$TripLineStopPayload<ExtArgs>[]
      routes: Prisma.$RouteTripLinePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      eventId: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["tripLine"]>
    composites: {}
  }

  type TripLineGetPayload<S extends boolean | null | undefined | TripLineDefaultArgs> = $Result.GetResult<Prisma.$TripLinePayload, S>

  type TripLineCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TripLineFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TripLineCountAggregateInputType | true
    }

  export interface TripLineDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TripLine'], meta: { name: 'TripLine' } }
    /**
     * Find zero or one TripLine that matches the filter.
     * @param {TripLineFindUniqueArgs} args - Arguments to find a TripLine
     * @example
     * // Get one TripLine
     * const tripLine = await prisma.tripLine.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TripLineFindUniqueArgs>(args: SelectSubset<T, TripLineFindUniqueArgs<ExtArgs>>): Prisma__TripLineClient<$Result.GetResult<Prisma.$TripLinePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TripLine that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TripLineFindUniqueOrThrowArgs} args - Arguments to find a TripLine
     * @example
     * // Get one TripLine
     * const tripLine = await prisma.tripLine.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TripLineFindUniqueOrThrowArgs>(args: SelectSubset<T, TripLineFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TripLineClient<$Result.GetResult<Prisma.$TripLinePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TripLine that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TripLineFindFirstArgs} args - Arguments to find a TripLine
     * @example
     * // Get one TripLine
     * const tripLine = await prisma.tripLine.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TripLineFindFirstArgs>(args?: SelectSubset<T, TripLineFindFirstArgs<ExtArgs>>): Prisma__TripLineClient<$Result.GetResult<Prisma.$TripLinePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TripLine that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TripLineFindFirstOrThrowArgs} args - Arguments to find a TripLine
     * @example
     * // Get one TripLine
     * const tripLine = await prisma.tripLine.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TripLineFindFirstOrThrowArgs>(args?: SelectSubset<T, TripLineFindFirstOrThrowArgs<ExtArgs>>): Prisma__TripLineClient<$Result.GetResult<Prisma.$TripLinePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TripLines that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TripLineFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TripLines
     * const tripLines = await prisma.tripLine.findMany()
     * 
     * // Get first 10 TripLines
     * const tripLines = await prisma.tripLine.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const tripLineWithIdOnly = await prisma.tripLine.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TripLineFindManyArgs>(args?: SelectSubset<T, TripLineFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TripLinePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TripLine.
     * @param {TripLineCreateArgs} args - Arguments to create a TripLine.
     * @example
     * // Create one TripLine
     * const TripLine = await prisma.tripLine.create({
     *   data: {
     *     // ... data to create a TripLine
     *   }
     * })
     * 
     */
    create<T extends TripLineCreateArgs>(args: SelectSubset<T, TripLineCreateArgs<ExtArgs>>): Prisma__TripLineClient<$Result.GetResult<Prisma.$TripLinePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TripLines.
     * @param {TripLineCreateManyArgs} args - Arguments to create many TripLines.
     * @example
     * // Create many TripLines
     * const tripLine = await prisma.tripLine.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TripLineCreateManyArgs>(args?: SelectSubset<T, TripLineCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TripLines and returns the data saved in the database.
     * @param {TripLineCreateManyAndReturnArgs} args - Arguments to create many TripLines.
     * @example
     * // Create many TripLines
     * const tripLine = await prisma.tripLine.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TripLines and only return the `id`
     * const tripLineWithIdOnly = await prisma.tripLine.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TripLineCreateManyAndReturnArgs>(args?: SelectSubset<T, TripLineCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TripLinePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TripLine.
     * @param {TripLineDeleteArgs} args - Arguments to delete one TripLine.
     * @example
     * // Delete one TripLine
     * const TripLine = await prisma.tripLine.delete({
     *   where: {
     *     // ... filter to delete one TripLine
     *   }
     * })
     * 
     */
    delete<T extends TripLineDeleteArgs>(args: SelectSubset<T, TripLineDeleteArgs<ExtArgs>>): Prisma__TripLineClient<$Result.GetResult<Prisma.$TripLinePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TripLine.
     * @param {TripLineUpdateArgs} args - Arguments to update one TripLine.
     * @example
     * // Update one TripLine
     * const tripLine = await prisma.tripLine.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TripLineUpdateArgs>(args: SelectSubset<T, TripLineUpdateArgs<ExtArgs>>): Prisma__TripLineClient<$Result.GetResult<Prisma.$TripLinePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TripLines.
     * @param {TripLineDeleteManyArgs} args - Arguments to filter TripLines to delete.
     * @example
     * // Delete a few TripLines
     * const { count } = await prisma.tripLine.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TripLineDeleteManyArgs>(args?: SelectSubset<T, TripLineDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TripLines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TripLineUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TripLines
     * const tripLine = await prisma.tripLine.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TripLineUpdateManyArgs>(args: SelectSubset<T, TripLineUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TripLines and returns the data updated in the database.
     * @param {TripLineUpdateManyAndReturnArgs} args - Arguments to update many TripLines.
     * @example
     * // Update many TripLines
     * const tripLine = await prisma.tripLine.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TripLines and only return the `id`
     * const tripLineWithIdOnly = await prisma.tripLine.updateManyAndReturn({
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
    updateManyAndReturn<T extends TripLineUpdateManyAndReturnArgs>(args: SelectSubset<T, TripLineUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TripLinePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TripLine.
     * @param {TripLineUpsertArgs} args - Arguments to update or create a TripLine.
     * @example
     * // Update or create a TripLine
     * const tripLine = await prisma.tripLine.upsert({
     *   create: {
     *     // ... data to create a TripLine
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TripLine we want to update
     *   }
     * })
     */
    upsert<T extends TripLineUpsertArgs>(args: SelectSubset<T, TripLineUpsertArgs<ExtArgs>>): Prisma__TripLineClient<$Result.GetResult<Prisma.$TripLinePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TripLines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TripLineCountArgs} args - Arguments to filter TripLines to count.
     * @example
     * // Count the number of TripLines
     * const count = await prisma.tripLine.count({
     *   where: {
     *     // ... the filter for the TripLines we want to count
     *   }
     * })
    **/
    count<T extends TripLineCountArgs>(
      args?: Subset<T, TripLineCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TripLineCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TripLine.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TripLineAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TripLineAggregateArgs>(args: Subset<T, TripLineAggregateArgs>): Prisma.PrismaPromise<GetTripLineAggregateType<T>>

    /**
     * Group by TripLine.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TripLineGroupByArgs} args - Group by arguments.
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
      T extends TripLineGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TripLineGroupByArgs['orderBy'] }
        : { orderBy?: TripLineGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, TripLineGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTripLineGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TripLine model
   */
  readonly fields: TripLineFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TripLine.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TripLineClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    event<T extends EventDefaultArgs<ExtArgs> = {}>(args?: Subset<T, EventDefaultArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    stops<T extends TripLine$stopsArgs<ExtArgs> = {}>(args?: Subset<T, TripLine$stopsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TripLineStopPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    routes<T extends TripLine$routesArgs<ExtArgs> = {}>(args?: Subset<T, TripLine$routesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RouteTripLinePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the TripLine model
   */
  interface TripLineFieldRefs {
    readonly id: FieldRef<"TripLine", 'Int'>
    readonly name: FieldRef<"TripLine", 'String'>
    readonly eventId: FieldRef<"TripLine", 'Int'>
    readonly createdAt: FieldRef<"TripLine", 'DateTime'>
    readonly updatedAt: FieldRef<"TripLine", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TripLine findUnique
   */
  export type TripLineFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLine
     */
    select?: TripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLine
     */
    omit?: TripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineInclude<ExtArgs> | null
    /**
     * Filter, which TripLine to fetch.
     */
    where: TripLineWhereUniqueInput
  }

  /**
   * TripLine findUniqueOrThrow
   */
  export type TripLineFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLine
     */
    select?: TripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLine
     */
    omit?: TripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineInclude<ExtArgs> | null
    /**
     * Filter, which TripLine to fetch.
     */
    where: TripLineWhereUniqueInput
  }

  /**
   * TripLine findFirst
   */
  export type TripLineFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLine
     */
    select?: TripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLine
     */
    omit?: TripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineInclude<ExtArgs> | null
    /**
     * Filter, which TripLine to fetch.
     */
    where?: TripLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TripLines to fetch.
     */
    orderBy?: TripLineOrderByWithRelationInput | TripLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TripLines.
     */
    cursor?: TripLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TripLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TripLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TripLines.
     */
    distinct?: TripLineScalarFieldEnum | TripLineScalarFieldEnum[]
  }

  /**
   * TripLine findFirstOrThrow
   */
  export type TripLineFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLine
     */
    select?: TripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLine
     */
    omit?: TripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineInclude<ExtArgs> | null
    /**
     * Filter, which TripLine to fetch.
     */
    where?: TripLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TripLines to fetch.
     */
    orderBy?: TripLineOrderByWithRelationInput | TripLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TripLines.
     */
    cursor?: TripLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TripLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TripLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TripLines.
     */
    distinct?: TripLineScalarFieldEnum | TripLineScalarFieldEnum[]
  }

  /**
   * TripLine findMany
   */
  export type TripLineFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLine
     */
    select?: TripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLine
     */
    omit?: TripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineInclude<ExtArgs> | null
    /**
     * Filter, which TripLines to fetch.
     */
    where?: TripLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TripLines to fetch.
     */
    orderBy?: TripLineOrderByWithRelationInput | TripLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TripLines.
     */
    cursor?: TripLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TripLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TripLines.
     */
    skip?: number
    distinct?: TripLineScalarFieldEnum | TripLineScalarFieldEnum[]
  }

  /**
   * TripLine create
   */
  export type TripLineCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLine
     */
    select?: TripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLine
     */
    omit?: TripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineInclude<ExtArgs> | null
    /**
     * The data needed to create a TripLine.
     */
    data: XOR<TripLineCreateInput, TripLineUncheckedCreateInput>
  }

  /**
   * TripLine createMany
   */
  export type TripLineCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TripLines.
     */
    data: TripLineCreateManyInput | TripLineCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TripLine createManyAndReturn
   */
  export type TripLineCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLine
     */
    select?: TripLineSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TripLine
     */
    omit?: TripLineOmit<ExtArgs> | null
    /**
     * The data used to create many TripLines.
     */
    data: TripLineCreateManyInput | TripLineCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TripLine update
   */
  export type TripLineUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLine
     */
    select?: TripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLine
     */
    omit?: TripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineInclude<ExtArgs> | null
    /**
     * The data needed to update a TripLine.
     */
    data: XOR<TripLineUpdateInput, TripLineUncheckedUpdateInput>
    /**
     * Choose, which TripLine to update.
     */
    where: TripLineWhereUniqueInput
  }

  /**
   * TripLine updateMany
   */
  export type TripLineUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TripLines.
     */
    data: XOR<TripLineUpdateManyMutationInput, TripLineUncheckedUpdateManyInput>
    /**
     * Filter which TripLines to update
     */
    where?: TripLineWhereInput
    /**
     * Limit how many TripLines to update.
     */
    limit?: number
  }

  /**
   * TripLine updateManyAndReturn
   */
  export type TripLineUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLine
     */
    select?: TripLineSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TripLine
     */
    omit?: TripLineOmit<ExtArgs> | null
    /**
     * The data used to update TripLines.
     */
    data: XOR<TripLineUpdateManyMutationInput, TripLineUncheckedUpdateManyInput>
    /**
     * Filter which TripLines to update
     */
    where?: TripLineWhereInput
    /**
     * Limit how many TripLines to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * TripLine upsert
   */
  export type TripLineUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLine
     */
    select?: TripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLine
     */
    omit?: TripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineInclude<ExtArgs> | null
    /**
     * The filter to search for the TripLine to update in case it exists.
     */
    where: TripLineWhereUniqueInput
    /**
     * In case the TripLine found by the `where` argument doesn't exist, create a new TripLine with this data.
     */
    create: XOR<TripLineCreateInput, TripLineUncheckedCreateInput>
    /**
     * In case the TripLine was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TripLineUpdateInput, TripLineUncheckedUpdateInput>
  }

  /**
   * TripLine delete
   */
  export type TripLineDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLine
     */
    select?: TripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLine
     */
    omit?: TripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineInclude<ExtArgs> | null
    /**
     * Filter which TripLine to delete.
     */
    where: TripLineWhereUniqueInput
  }

  /**
   * TripLine deleteMany
   */
  export type TripLineDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TripLines to delete
     */
    where?: TripLineWhereInput
    /**
     * Limit how many TripLines to delete.
     */
    limit?: number
  }

  /**
   * TripLine.stops
   */
  export type TripLine$stopsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLineStop
     */
    select?: TripLineStopSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLineStop
     */
    omit?: TripLineStopOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineStopInclude<ExtArgs> | null
    where?: TripLineStopWhereInput
    orderBy?: TripLineStopOrderByWithRelationInput | TripLineStopOrderByWithRelationInput[]
    cursor?: TripLineStopWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TripLineStopScalarFieldEnum | TripLineStopScalarFieldEnum[]
  }

  /**
   * TripLine.routes
   */
  export type TripLine$routesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RouteTripLine
     */
    select?: RouteTripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RouteTripLine
     */
    omit?: RouteTripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteTripLineInclude<ExtArgs> | null
    where?: RouteTripLineWhereInput
    orderBy?: RouteTripLineOrderByWithRelationInput | RouteTripLineOrderByWithRelationInput[]
    cursor?: RouteTripLineWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RouteTripLineScalarFieldEnum | RouteTripLineScalarFieldEnum[]
  }

  /**
   * TripLine without action
   */
  export type TripLineDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLine
     */
    select?: TripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLine
     */
    omit?: TripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineInclude<ExtArgs> | null
  }


  /**
   * Model TripLineStop
   */

  export type AggregateTripLineStop = {
    _count: TripLineStopCountAggregateOutputType | null
    _avg: TripLineStopAvgAggregateOutputType | null
    _sum: TripLineStopSumAggregateOutputType | null
    _min: TripLineStopMinAggregateOutputType | null
    _max: TripLineStopMaxAggregateOutputType | null
  }

  export type TripLineStopAvgAggregateOutputType = {
    id: number | null
    tripLineId: number | null
    destinationId: number | null
    stopOrder: number | null
  }

  export type TripLineStopSumAggregateOutputType = {
    id: number | null
    tripLineId: number | null
    destinationId: number | null
    stopOrder: number | null
  }

  export type TripLineStopMinAggregateOutputType = {
    id: number | null
    tripLineId: number | null
    destinationId: number | null
    stopOrder: number | null
  }

  export type TripLineStopMaxAggregateOutputType = {
    id: number | null
    tripLineId: number | null
    destinationId: number | null
    stopOrder: number | null
  }

  export type TripLineStopCountAggregateOutputType = {
    id: number
    tripLineId: number
    destinationId: number
    stopOrder: number
    _all: number
  }


  export type TripLineStopAvgAggregateInputType = {
    id?: true
    tripLineId?: true
    destinationId?: true
    stopOrder?: true
  }

  export type TripLineStopSumAggregateInputType = {
    id?: true
    tripLineId?: true
    destinationId?: true
    stopOrder?: true
  }

  export type TripLineStopMinAggregateInputType = {
    id?: true
    tripLineId?: true
    destinationId?: true
    stopOrder?: true
  }

  export type TripLineStopMaxAggregateInputType = {
    id?: true
    tripLineId?: true
    destinationId?: true
    stopOrder?: true
  }

  export type TripLineStopCountAggregateInputType = {
    id?: true
    tripLineId?: true
    destinationId?: true
    stopOrder?: true
    _all?: true
  }

  export type TripLineStopAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TripLineStop to aggregate.
     */
    where?: TripLineStopWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TripLineStops to fetch.
     */
    orderBy?: TripLineStopOrderByWithRelationInput | TripLineStopOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TripLineStopWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TripLineStops from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TripLineStops.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TripLineStops
    **/
    _count?: true | TripLineStopCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TripLineStopAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TripLineStopSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TripLineStopMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TripLineStopMaxAggregateInputType
  }

  export type GetTripLineStopAggregateType<T extends TripLineStopAggregateArgs> = {
        [P in keyof T & keyof AggregateTripLineStop]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTripLineStop[P]>
      : GetScalarType<T[P], AggregateTripLineStop[P]>
  }




  export type TripLineStopGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TripLineStopWhereInput
    orderBy?: TripLineStopOrderByWithAggregationInput | TripLineStopOrderByWithAggregationInput[]
    by: TripLineStopScalarFieldEnum[] | TripLineStopScalarFieldEnum
    having?: TripLineStopScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TripLineStopCountAggregateInputType | true
    _avg?: TripLineStopAvgAggregateInputType
    _sum?: TripLineStopSumAggregateInputType
    _min?: TripLineStopMinAggregateInputType
    _max?: TripLineStopMaxAggregateInputType
  }

  export type TripLineStopGroupByOutputType = {
    id: number
    tripLineId: number
    destinationId: number
    stopOrder: number
    _count: TripLineStopCountAggregateOutputType | null
    _avg: TripLineStopAvgAggregateOutputType | null
    _sum: TripLineStopSumAggregateOutputType | null
    _min: TripLineStopMinAggregateOutputType | null
    _max: TripLineStopMaxAggregateOutputType | null
  }

  type GetTripLineStopGroupByPayload<T extends TripLineStopGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TripLineStopGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TripLineStopGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TripLineStopGroupByOutputType[P]>
            : GetScalarType<T[P], TripLineStopGroupByOutputType[P]>
        }
      >
    >


  export type TripLineStopSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tripLineId?: boolean
    destinationId?: boolean
    stopOrder?: boolean
    tripLine?: boolean | TripLineDefaultArgs<ExtArgs>
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tripLineStop"]>

  export type TripLineStopSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tripLineId?: boolean
    destinationId?: boolean
    stopOrder?: boolean
    tripLine?: boolean | TripLineDefaultArgs<ExtArgs>
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tripLineStop"]>

  export type TripLineStopSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tripLineId?: boolean
    destinationId?: boolean
    stopOrder?: boolean
    tripLine?: boolean | TripLineDefaultArgs<ExtArgs>
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tripLineStop"]>

  export type TripLineStopSelectScalar = {
    id?: boolean
    tripLineId?: boolean
    destinationId?: boolean
    stopOrder?: boolean
  }

  export type TripLineStopOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tripLineId" | "destinationId" | "stopOrder", ExtArgs["result"]["tripLineStop"]>
  export type TripLineStopInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tripLine?: boolean | TripLineDefaultArgs<ExtArgs>
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
  }
  export type TripLineStopIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tripLine?: boolean | TripLineDefaultArgs<ExtArgs>
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
  }
  export type TripLineStopIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tripLine?: boolean | TripLineDefaultArgs<ExtArgs>
    destination?: boolean | DestinationDefaultArgs<ExtArgs>
  }

  export type $TripLineStopPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TripLineStop"
    objects: {
      tripLine: Prisma.$TripLinePayload<ExtArgs>
      destination: Prisma.$DestinationPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      tripLineId: number
      destinationId: number
      stopOrder: number
    }, ExtArgs["result"]["tripLineStop"]>
    composites: {}
  }

  type TripLineStopGetPayload<S extends boolean | null | undefined | TripLineStopDefaultArgs> = $Result.GetResult<Prisma.$TripLineStopPayload, S>

  type TripLineStopCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TripLineStopFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TripLineStopCountAggregateInputType | true
    }

  export interface TripLineStopDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TripLineStop'], meta: { name: 'TripLineStop' } }
    /**
     * Find zero or one TripLineStop that matches the filter.
     * @param {TripLineStopFindUniqueArgs} args - Arguments to find a TripLineStop
     * @example
     * // Get one TripLineStop
     * const tripLineStop = await prisma.tripLineStop.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TripLineStopFindUniqueArgs>(args: SelectSubset<T, TripLineStopFindUniqueArgs<ExtArgs>>): Prisma__TripLineStopClient<$Result.GetResult<Prisma.$TripLineStopPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TripLineStop that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TripLineStopFindUniqueOrThrowArgs} args - Arguments to find a TripLineStop
     * @example
     * // Get one TripLineStop
     * const tripLineStop = await prisma.tripLineStop.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TripLineStopFindUniqueOrThrowArgs>(args: SelectSubset<T, TripLineStopFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TripLineStopClient<$Result.GetResult<Prisma.$TripLineStopPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TripLineStop that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TripLineStopFindFirstArgs} args - Arguments to find a TripLineStop
     * @example
     * // Get one TripLineStop
     * const tripLineStop = await prisma.tripLineStop.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TripLineStopFindFirstArgs>(args?: SelectSubset<T, TripLineStopFindFirstArgs<ExtArgs>>): Prisma__TripLineStopClient<$Result.GetResult<Prisma.$TripLineStopPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TripLineStop that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TripLineStopFindFirstOrThrowArgs} args - Arguments to find a TripLineStop
     * @example
     * // Get one TripLineStop
     * const tripLineStop = await prisma.tripLineStop.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TripLineStopFindFirstOrThrowArgs>(args?: SelectSubset<T, TripLineStopFindFirstOrThrowArgs<ExtArgs>>): Prisma__TripLineStopClient<$Result.GetResult<Prisma.$TripLineStopPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TripLineStops that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TripLineStopFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TripLineStops
     * const tripLineStops = await prisma.tripLineStop.findMany()
     * 
     * // Get first 10 TripLineStops
     * const tripLineStops = await prisma.tripLineStop.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const tripLineStopWithIdOnly = await prisma.tripLineStop.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TripLineStopFindManyArgs>(args?: SelectSubset<T, TripLineStopFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TripLineStopPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TripLineStop.
     * @param {TripLineStopCreateArgs} args - Arguments to create a TripLineStop.
     * @example
     * // Create one TripLineStop
     * const TripLineStop = await prisma.tripLineStop.create({
     *   data: {
     *     // ... data to create a TripLineStop
     *   }
     * })
     * 
     */
    create<T extends TripLineStopCreateArgs>(args: SelectSubset<T, TripLineStopCreateArgs<ExtArgs>>): Prisma__TripLineStopClient<$Result.GetResult<Prisma.$TripLineStopPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TripLineStops.
     * @param {TripLineStopCreateManyArgs} args - Arguments to create many TripLineStops.
     * @example
     * // Create many TripLineStops
     * const tripLineStop = await prisma.tripLineStop.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TripLineStopCreateManyArgs>(args?: SelectSubset<T, TripLineStopCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TripLineStops and returns the data saved in the database.
     * @param {TripLineStopCreateManyAndReturnArgs} args - Arguments to create many TripLineStops.
     * @example
     * // Create many TripLineStops
     * const tripLineStop = await prisma.tripLineStop.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TripLineStops and only return the `id`
     * const tripLineStopWithIdOnly = await prisma.tripLineStop.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TripLineStopCreateManyAndReturnArgs>(args?: SelectSubset<T, TripLineStopCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TripLineStopPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TripLineStop.
     * @param {TripLineStopDeleteArgs} args - Arguments to delete one TripLineStop.
     * @example
     * // Delete one TripLineStop
     * const TripLineStop = await prisma.tripLineStop.delete({
     *   where: {
     *     // ... filter to delete one TripLineStop
     *   }
     * })
     * 
     */
    delete<T extends TripLineStopDeleteArgs>(args: SelectSubset<T, TripLineStopDeleteArgs<ExtArgs>>): Prisma__TripLineStopClient<$Result.GetResult<Prisma.$TripLineStopPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TripLineStop.
     * @param {TripLineStopUpdateArgs} args - Arguments to update one TripLineStop.
     * @example
     * // Update one TripLineStop
     * const tripLineStop = await prisma.tripLineStop.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TripLineStopUpdateArgs>(args: SelectSubset<T, TripLineStopUpdateArgs<ExtArgs>>): Prisma__TripLineStopClient<$Result.GetResult<Prisma.$TripLineStopPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TripLineStops.
     * @param {TripLineStopDeleteManyArgs} args - Arguments to filter TripLineStops to delete.
     * @example
     * // Delete a few TripLineStops
     * const { count } = await prisma.tripLineStop.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TripLineStopDeleteManyArgs>(args?: SelectSubset<T, TripLineStopDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TripLineStops.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TripLineStopUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TripLineStops
     * const tripLineStop = await prisma.tripLineStop.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TripLineStopUpdateManyArgs>(args: SelectSubset<T, TripLineStopUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TripLineStops and returns the data updated in the database.
     * @param {TripLineStopUpdateManyAndReturnArgs} args - Arguments to update many TripLineStops.
     * @example
     * // Update many TripLineStops
     * const tripLineStop = await prisma.tripLineStop.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TripLineStops and only return the `id`
     * const tripLineStopWithIdOnly = await prisma.tripLineStop.updateManyAndReturn({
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
    updateManyAndReturn<T extends TripLineStopUpdateManyAndReturnArgs>(args: SelectSubset<T, TripLineStopUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TripLineStopPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TripLineStop.
     * @param {TripLineStopUpsertArgs} args - Arguments to update or create a TripLineStop.
     * @example
     * // Update or create a TripLineStop
     * const tripLineStop = await prisma.tripLineStop.upsert({
     *   create: {
     *     // ... data to create a TripLineStop
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TripLineStop we want to update
     *   }
     * })
     */
    upsert<T extends TripLineStopUpsertArgs>(args: SelectSubset<T, TripLineStopUpsertArgs<ExtArgs>>): Prisma__TripLineStopClient<$Result.GetResult<Prisma.$TripLineStopPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TripLineStops.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TripLineStopCountArgs} args - Arguments to filter TripLineStops to count.
     * @example
     * // Count the number of TripLineStops
     * const count = await prisma.tripLineStop.count({
     *   where: {
     *     // ... the filter for the TripLineStops we want to count
     *   }
     * })
    **/
    count<T extends TripLineStopCountArgs>(
      args?: Subset<T, TripLineStopCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TripLineStopCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TripLineStop.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TripLineStopAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TripLineStopAggregateArgs>(args: Subset<T, TripLineStopAggregateArgs>): Prisma.PrismaPromise<GetTripLineStopAggregateType<T>>

    /**
     * Group by TripLineStop.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TripLineStopGroupByArgs} args - Group by arguments.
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
      T extends TripLineStopGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TripLineStopGroupByArgs['orderBy'] }
        : { orderBy?: TripLineStopGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, TripLineStopGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTripLineStopGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TripLineStop model
   */
  readonly fields: TripLineStopFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TripLineStop.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TripLineStopClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    tripLine<T extends TripLineDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TripLineDefaultArgs<ExtArgs>>): Prisma__TripLineClient<$Result.GetResult<Prisma.$TripLinePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    destination<T extends DestinationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DestinationDefaultArgs<ExtArgs>>): Prisma__DestinationClient<$Result.GetResult<Prisma.$DestinationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the TripLineStop model
   */
  interface TripLineStopFieldRefs {
    readonly id: FieldRef<"TripLineStop", 'Int'>
    readonly tripLineId: FieldRef<"TripLineStop", 'Int'>
    readonly destinationId: FieldRef<"TripLineStop", 'Int'>
    readonly stopOrder: FieldRef<"TripLineStop", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * TripLineStop findUnique
   */
  export type TripLineStopFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLineStop
     */
    select?: TripLineStopSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLineStop
     */
    omit?: TripLineStopOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineStopInclude<ExtArgs> | null
    /**
     * Filter, which TripLineStop to fetch.
     */
    where: TripLineStopWhereUniqueInput
  }

  /**
   * TripLineStop findUniqueOrThrow
   */
  export type TripLineStopFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLineStop
     */
    select?: TripLineStopSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLineStop
     */
    omit?: TripLineStopOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineStopInclude<ExtArgs> | null
    /**
     * Filter, which TripLineStop to fetch.
     */
    where: TripLineStopWhereUniqueInput
  }

  /**
   * TripLineStop findFirst
   */
  export type TripLineStopFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLineStop
     */
    select?: TripLineStopSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLineStop
     */
    omit?: TripLineStopOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineStopInclude<ExtArgs> | null
    /**
     * Filter, which TripLineStop to fetch.
     */
    where?: TripLineStopWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TripLineStops to fetch.
     */
    orderBy?: TripLineStopOrderByWithRelationInput | TripLineStopOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TripLineStops.
     */
    cursor?: TripLineStopWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TripLineStops from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TripLineStops.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TripLineStops.
     */
    distinct?: TripLineStopScalarFieldEnum | TripLineStopScalarFieldEnum[]
  }

  /**
   * TripLineStop findFirstOrThrow
   */
  export type TripLineStopFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLineStop
     */
    select?: TripLineStopSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLineStop
     */
    omit?: TripLineStopOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineStopInclude<ExtArgs> | null
    /**
     * Filter, which TripLineStop to fetch.
     */
    where?: TripLineStopWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TripLineStops to fetch.
     */
    orderBy?: TripLineStopOrderByWithRelationInput | TripLineStopOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TripLineStops.
     */
    cursor?: TripLineStopWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TripLineStops from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TripLineStops.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TripLineStops.
     */
    distinct?: TripLineStopScalarFieldEnum | TripLineStopScalarFieldEnum[]
  }

  /**
   * TripLineStop findMany
   */
  export type TripLineStopFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLineStop
     */
    select?: TripLineStopSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLineStop
     */
    omit?: TripLineStopOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineStopInclude<ExtArgs> | null
    /**
     * Filter, which TripLineStops to fetch.
     */
    where?: TripLineStopWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TripLineStops to fetch.
     */
    orderBy?: TripLineStopOrderByWithRelationInput | TripLineStopOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TripLineStops.
     */
    cursor?: TripLineStopWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TripLineStops from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TripLineStops.
     */
    skip?: number
    distinct?: TripLineStopScalarFieldEnum | TripLineStopScalarFieldEnum[]
  }

  /**
   * TripLineStop create
   */
  export type TripLineStopCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLineStop
     */
    select?: TripLineStopSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLineStop
     */
    omit?: TripLineStopOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineStopInclude<ExtArgs> | null
    /**
     * The data needed to create a TripLineStop.
     */
    data: XOR<TripLineStopCreateInput, TripLineStopUncheckedCreateInput>
  }

  /**
   * TripLineStop createMany
   */
  export type TripLineStopCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TripLineStops.
     */
    data: TripLineStopCreateManyInput | TripLineStopCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TripLineStop createManyAndReturn
   */
  export type TripLineStopCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLineStop
     */
    select?: TripLineStopSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TripLineStop
     */
    omit?: TripLineStopOmit<ExtArgs> | null
    /**
     * The data used to create many TripLineStops.
     */
    data: TripLineStopCreateManyInput | TripLineStopCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineStopIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TripLineStop update
   */
  export type TripLineStopUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLineStop
     */
    select?: TripLineStopSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLineStop
     */
    omit?: TripLineStopOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineStopInclude<ExtArgs> | null
    /**
     * The data needed to update a TripLineStop.
     */
    data: XOR<TripLineStopUpdateInput, TripLineStopUncheckedUpdateInput>
    /**
     * Choose, which TripLineStop to update.
     */
    where: TripLineStopWhereUniqueInput
  }

  /**
   * TripLineStop updateMany
   */
  export type TripLineStopUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TripLineStops.
     */
    data: XOR<TripLineStopUpdateManyMutationInput, TripLineStopUncheckedUpdateManyInput>
    /**
     * Filter which TripLineStops to update
     */
    where?: TripLineStopWhereInput
    /**
     * Limit how many TripLineStops to update.
     */
    limit?: number
  }

  /**
   * TripLineStop updateManyAndReturn
   */
  export type TripLineStopUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLineStop
     */
    select?: TripLineStopSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TripLineStop
     */
    omit?: TripLineStopOmit<ExtArgs> | null
    /**
     * The data used to update TripLineStops.
     */
    data: XOR<TripLineStopUpdateManyMutationInput, TripLineStopUncheckedUpdateManyInput>
    /**
     * Filter which TripLineStops to update
     */
    where?: TripLineStopWhereInput
    /**
     * Limit how many TripLineStops to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineStopIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * TripLineStop upsert
   */
  export type TripLineStopUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLineStop
     */
    select?: TripLineStopSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLineStop
     */
    omit?: TripLineStopOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineStopInclude<ExtArgs> | null
    /**
     * The filter to search for the TripLineStop to update in case it exists.
     */
    where: TripLineStopWhereUniqueInput
    /**
     * In case the TripLineStop found by the `where` argument doesn't exist, create a new TripLineStop with this data.
     */
    create: XOR<TripLineStopCreateInput, TripLineStopUncheckedCreateInput>
    /**
     * In case the TripLineStop was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TripLineStopUpdateInput, TripLineStopUncheckedUpdateInput>
  }

  /**
   * TripLineStop delete
   */
  export type TripLineStopDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLineStop
     */
    select?: TripLineStopSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLineStop
     */
    omit?: TripLineStopOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineStopInclude<ExtArgs> | null
    /**
     * Filter which TripLineStop to delete.
     */
    where: TripLineStopWhereUniqueInput
  }

  /**
   * TripLineStop deleteMany
   */
  export type TripLineStopDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TripLineStops to delete
     */
    where?: TripLineStopWhereInput
    /**
     * Limit how many TripLineStops to delete.
     */
    limit?: number
  }

  /**
   * TripLineStop without action
   */
  export type TripLineStopDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TripLineStop
     */
    select?: TripLineStopSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TripLineStop
     */
    omit?: TripLineStopOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TripLineStopInclude<ExtArgs> | null
  }


  /**
   * Model RouteTripLine
   */

  export type AggregateRouteTripLine = {
    _count: RouteTripLineCountAggregateOutputType | null
    _avg: RouteTripLineAvgAggregateOutputType | null
    _sum: RouteTripLineSumAggregateOutputType | null
    _min: RouteTripLineMinAggregateOutputType | null
    _max: RouteTripLineMaxAggregateOutputType | null
  }

  export type RouteTripLineAvgAggregateOutputType = {
    id: number | null
    routeId: number | null
    tripLineId: number | null
  }

  export type RouteTripLineSumAggregateOutputType = {
    id: number | null
    routeId: number | null
    tripLineId: number | null
  }

  export type RouteTripLineMinAggregateOutputType = {
    id: number | null
    routeId: number | null
    tripLineId: number | null
  }

  export type RouteTripLineMaxAggregateOutputType = {
    id: number | null
    routeId: number | null
    tripLineId: number | null
  }

  export type RouteTripLineCountAggregateOutputType = {
    id: number
    routeId: number
    tripLineId: number
    _all: number
  }


  export type RouteTripLineAvgAggregateInputType = {
    id?: true
    routeId?: true
    tripLineId?: true
  }

  export type RouteTripLineSumAggregateInputType = {
    id?: true
    routeId?: true
    tripLineId?: true
  }

  export type RouteTripLineMinAggregateInputType = {
    id?: true
    routeId?: true
    tripLineId?: true
  }

  export type RouteTripLineMaxAggregateInputType = {
    id?: true
    routeId?: true
    tripLineId?: true
  }

  export type RouteTripLineCountAggregateInputType = {
    id?: true
    routeId?: true
    tripLineId?: true
    _all?: true
  }

  export type RouteTripLineAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RouteTripLine to aggregate.
     */
    where?: RouteTripLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RouteTripLines to fetch.
     */
    orderBy?: RouteTripLineOrderByWithRelationInput | RouteTripLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RouteTripLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RouteTripLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RouteTripLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RouteTripLines
    **/
    _count?: true | RouteTripLineCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RouteTripLineAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RouteTripLineSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RouteTripLineMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RouteTripLineMaxAggregateInputType
  }

  export type GetRouteTripLineAggregateType<T extends RouteTripLineAggregateArgs> = {
        [P in keyof T & keyof AggregateRouteTripLine]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRouteTripLine[P]>
      : GetScalarType<T[P], AggregateRouteTripLine[P]>
  }




  export type RouteTripLineGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RouteTripLineWhereInput
    orderBy?: RouteTripLineOrderByWithAggregationInput | RouteTripLineOrderByWithAggregationInput[]
    by: RouteTripLineScalarFieldEnum[] | RouteTripLineScalarFieldEnum
    having?: RouteTripLineScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RouteTripLineCountAggregateInputType | true
    _avg?: RouteTripLineAvgAggregateInputType
    _sum?: RouteTripLineSumAggregateInputType
    _min?: RouteTripLineMinAggregateInputType
    _max?: RouteTripLineMaxAggregateInputType
  }

  export type RouteTripLineGroupByOutputType = {
    id: number
    routeId: number
    tripLineId: number
    _count: RouteTripLineCountAggregateOutputType | null
    _avg: RouteTripLineAvgAggregateOutputType | null
    _sum: RouteTripLineSumAggregateOutputType | null
    _min: RouteTripLineMinAggregateOutputType | null
    _max: RouteTripLineMaxAggregateOutputType | null
  }

  type GetRouteTripLineGroupByPayload<T extends RouteTripLineGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RouteTripLineGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RouteTripLineGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RouteTripLineGroupByOutputType[P]>
            : GetScalarType<T[P], RouteTripLineGroupByOutputType[P]>
        }
      >
    >


  export type RouteTripLineSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    routeId?: boolean
    tripLineId?: boolean
    route?: boolean | RouteDefaultArgs<ExtArgs>
    tripLine?: boolean | TripLineDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["routeTripLine"]>

  export type RouteTripLineSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    routeId?: boolean
    tripLineId?: boolean
    route?: boolean | RouteDefaultArgs<ExtArgs>
    tripLine?: boolean | TripLineDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["routeTripLine"]>

  export type RouteTripLineSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    routeId?: boolean
    tripLineId?: boolean
    route?: boolean | RouteDefaultArgs<ExtArgs>
    tripLine?: boolean | TripLineDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["routeTripLine"]>

  export type RouteTripLineSelectScalar = {
    id?: boolean
    routeId?: boolean
    tripLineId?: boolean
  }

  export type RouteTripLineOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "routeId" | "tripLineId", ExtArgs["result"]["routeTripLine"]>
  export type RouteTripLineInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    route?: boolean | RouteDefaultArgs<ExtArgs>
    tripLine?: boolean | TripLineDefaultArgs<ExtArgs>
  }
  export type RouteTripLineIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    route?: boolean | RouteDefaultArgs<ExtArgs>
    tripLine?: boolean | TripLineDefaultArgs<ExtArgs>
  }
  export type RouteTripLineIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    route?: boolean | RouteDefaultArgs<ExtArgs>
    tripLine?: boolean | TripLineDefaultArgs<ExtArgs>
  }

  export type $RouteTripLinePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RouteTripLine"
    objects: {
      route: Prisma.$RoutePayload<ExtArgs>
      tripLine: Prisma.$TripLinePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      routeId: number
      tripLineId: number
    }, ExtArgs["result"]["routeTripLine"]>
    composites: {}
  }

  type RouteTripLineGetPayload<S extends boolean | null | undefined | RouteTripLineDefaultArgs> = $Result.GetResult<Prisma.$RouteTripLinePayload, S>

  type RouteTripLineCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RouteTripLineFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RouteTripLineCountAggregateInputType | true
    }

  export interface RouteTripLineDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RouteTripLine'], meta: { name: 'RouteTripLine' } }
    /**
     * Find zero or one RouteTripLine that matches the filter.
     * @param {RouteTripLineFindUniqueArgs} args - Arguments to find a RouteTripLine
     * @example
     * // Get one RouteTripLine
     * const routeTripLine = await prisma.routeTripLine.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RouteTripLineFindUniqueArgs>(args: SelectSubset<T, RouteTripLineFindUniqueArgs<ExtArgs>>): Prisma__RouteTripLineClient<$Result.GetResult<Prisma.$RouteTripLinePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RouteTripLine that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RouteTripLineFindUniqueOrThrowArgs} args - Arguments to find a RouteTripLine
     * @example
     * // Get one RouteTripLine
     * const routeTripLine = await prisma.routeTripLine.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RouteTripLineFindUniqueOrThrowArgs>(args: SelectSubset<T, RouteTripLineFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RouteTripLineClient<$Result.GetResult<Prisma.$RouteTripLinePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RouteTripLine that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RouteTripLineFindFirstArgs} args - Arguments to find a RouteTripLine
     * @example
     * // Get one RouteTripLine
     * const routeTripLine = await prisma.routeTripLine.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RouteTripLineFindFirstArgs>(args?: SelectSubset<T, RouteTripLineFindFirstArgs<ExtArgs>>): Prisma__RouteTripLineClient<$Result.GetResult<Prisma.$RouteTripLinePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RouteTripLine that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RouteTripLineFindFirstOrThrowArgs} args - Arguments to find a RouteTripLine
     * @example
     * // Get one RouteTripLine
     * const routeTripLine = await prisma.routeTripLine.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RouteTripLineFindFirstOrThrowArgs>(args?: SelectSubset<T, RouteTripLineFindFirstOrThrowArgs<ExtArgs>>): Prisma__RouteTripLineClient<$Result.GetResult<Prisma.$RouteTripLinePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RouteTripLines that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RouteTripLineFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RouteTripLines
     * const routeTripLines = await prisma.routeTripLine.findMany()
     * 
     * // Get first 10 RouteTripLines
     * const routeTripLines = await prisma.routeTripLine.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const routeTripLineWithIdOnly = await prisma.routeTripLine.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RouteTripLineFindManyArgs>(args?: SelectSubset<T, RouteTripLineFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RouteTripLinePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RouteTripLine.
     * @param {RouteTripLineCreateArgs} args - Arguments to create a RouteTripLine.
     * @example
     * // Create one RouteTripLine
     * const RouteTripLine = await prisma.routeTripLine.create({
     *   data: {
     *     // ... data to create a RouteTripLine
     *   }
     * })
     * 
     */
    create<T extends RouteTripLineCreateArgs>(args: SelectSubset<T, RouteTripLineCreateArgs<ExtArgs>>): Prisma__RouteTripLineClient<$Result.GetResult<Prisma.$RouteTripLinePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RouteTripLines.
     * @param {RouteTripLineCreateManyArgs} args - Arguments to create many RouteTripLines.
     * @example
     * // Create many RouteTripLines
     * const routeTripLine = await prisma.routeTripLine.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RouteTripLineCreateManyArgs>(args?: SelectSubset<T, RouteTripLineCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RouteTripLines and returns the data saved in the database.
     * @param {RouteTripLineCreateManyAndReturnArgs} args - Arguments to create many RouteTripLines.
     * @example
     * // Create many RouteTripLines
     * const routeTripLine = await prisma.routeTripLine.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RouteTripLines and only return the `id`
     * const routeTripLineWithIdOnly = await prisma.routeTripLine.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RouteTripLineCreateManyAndReturnArgs>(args?: SelectSubset<T, RouteTripLineCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RouteTripLinePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a RouteTripLine.
     * @param {RouteTripLineDeleteArgs} args - Arguments to delete one RouteTripLine.
     * @example
     * // Delete one RouteTripLine
     * const RouteTripLine = await prisma.routeTripLine.delete({
     *   where: {
     *     // ... filter to delete one RouteTripLine
     *   }
     * })
     * 
     */
    delete<T extends RouteTripLineDeleteArgs>(args: SelectSubset<T, RouteTripLineDeleteArgs<ExtArgs>>): Prisma__RouteTripLineClient<$Result.GetResult<Prisma.$RouteTripLinePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RouteTripLine.
     * @param {RouteTripLineUpdateArgs} args - Arguments to update one RouteTripLine.
     * @example
     * // Update one RouteTripLine
     * const routeTripLine = await prisma.routeTripLine.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RouteTripLineUpdateArgs>(args: SelectSubset<T, RouteTripLineUpdateArgs<ExtArgs>>): Prisma__RouteTripLineClient<$Result.GetResult<Prisma.$RouteTripLinePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RouteTripLines.
     * @param {RouteTripLineDeleteManyArgs} args - Arguments to filter RouteTripLines to delete.
     * @example
     * // Delete a few RouteTripLines
     * const { count } = await prisma.routeTripLine.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RouteTripLineDeleteManyArgs>(args?: SelectSubset<T, RouteTripLineDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RouteTripLines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RouteTripLineUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RouteTripLines
     * const routeTripLine = await prisma.routeTripLine.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RouteTripLineUpdateManyArgs>(args: SelectSubset<T, RouteTripLineUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RouteTripLines and returns the data updated in the database.
     * @param {RouteTripLineUpdateManyAndReturnArgs} args - Arguments to update many RouteTripLines.
     * @example
     * // Update many RouteTripLines
     * const routeTripLine = await prisma.routeTripLine.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more RouteTripLines and only return the `id`
     * const routeTripLineWithIdOnly = await prisma.routeTripLine.updateManyAndReturn({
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
    updateManyAndReturn<T extends RouteTripLineUpdateManyAndReturnArgs>(args: SelectSubset<T, RouteTripLineUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RouteTripLinePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one RouteTripLine.
     * @param {RouteTripLineUpsertArgs} args - Arguments to update or create a RouteTripLine.
     * @example
     * // Update or create a RouteTripLine
     * const routeTripLine = await prisma.routeTripLine.upsert({
     *   create: {
     *     // ... data to create a RouteTripLine
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RouteTripLine we want to update
     *   }
     * })
     */
    upsert<T extends RouteTripLineUpsertArgs>(args: SelectSubset<T, RouteTripLineUpsertArgs<ExtArgs>>): Prisma__RouteTripLineClient<$Result.GetResult<Prisma.$RouteTripLinePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RouteTripLines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RouteTripLineCountArgs} args - Arguments to filter RouteTripLines to count.
     * @example
     * // Count the number of RouteTripLines
     * const count = await prisma.routeTripLine.count({
     *   where: {
     *     // ... the filter for the RouteTripLines we want to count
     *   }
     * })
    **/
    count<T extends RouteTripLineCountArgs>(
      args?: Subset<T, RouteTripLineCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RouteTripLineCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RouteTripLine.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RouteTripLineAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RouteTripLineAggregateArgs>(args: Subset<T, RouteTripLineAggregateArgs>): Prisma.PrismaPromise<GetRouteTripLineAggregateType<T>>

    /**
     * Group by RouteTripLine.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RouteTripLineGroupByArgs} args - Group by arguments.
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
      T extends RouteTripLineGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RouteTripLineGroupByArgs['orderBy'] }
        : { orderBy?: RouteTripLineGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, RouteTripLineGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRouteTripLineGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RouteTripLine model
   */
  readonly fields: RouteTripLineFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RouteTripLine.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RouteTripLineClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    route<T extends RouteDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RouteDefaultArgs<ExtArgs>>): Prisma__RouteClient<$Result.GetResult<Prisma.$RoutePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    tripLine<T extends TripLineDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TripLineDefaultArgs<ExtArgs>>): Prisma__TripLineClient<$Result.GetResult<Prisma.$TripLinePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the RouteTripLine model
   */
  interface RouteTripLineFieldRefs {
    readonly id: FieldRef<"RouteTripLine", 'Int'>
    readonly routeId: FieldRef<"RouteTripLine", 'Int'>
    readonly tripLineId: FieldRef<"RouteTripLine", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * RouteTripLine findUnique
   */
  export type RouteTripLineFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RouteTripLine
     */
    select?: RouteTripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RouteTripLine
     */
    omit?: RouteTripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteTripLineInclude<ExtArgs> | null
    /**
     * Filter, which RouteTripLine to fetch.
     */
    where: RouteTripLineWhereUniqueInput
  }

  /**
   * RouteTripLine findUniqueOrThrow
   */
  export type RouteTripLineFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RouteTripLine
     */
    select?: RouteTripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RouteTripLine
     */
    omit?: RouteTripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteTripLineInclude<ExtArgs> | null
    /**
     * Filter, which RouteTripLine to fetch.
     */
    where: RouteTripLineWhereUniqueInput
  }

  /**
   * RouteTripLine findFirst
   */
  export type RouteTripLineFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RouteTripLine
     */
    select?: RouteTripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RouteTripLine
     */
    omit?: RouteTripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteTripLineInclude<ExtArgs> | null
    /**
     * Filter, which RouteTripLine to fetch.
     */
    where?: RouteTripLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RouteTripLines to fetch.
     */
    orderBy?: RouteTripLineOrderByWithRelationInput | RouteTripLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RouteTripLines.
     */
    cursor?: RouteTripLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RouteTripLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RouteTripLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RouteTripLines.
     */
    distinct?: RouteTripLineScalarFieldEnum | RouteTripLineScalarFieldEnum[]
  }

  /**
   * RouteTripLine findFirstOrThrow
   */
  export type RouteTripLineFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RouteTripLine
     */
    select?: RouteTripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RouteTripLine
     */
    omit?: RouteTripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteTripLineInclude<ExtArgs> | null
    /**
     * Filter, which RouteTripLine to fetch.
     */
    where?: RouteTripLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RouteTripLines to fetch.
     */
    orderBy?: RouteTripLineOrderByWithRelationInput | RouteTripLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RouteTripLines.
     */
    cursor?: RouteTripLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RouteTripLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RouteTripLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RouteTripLines.
     */
    distinct?: RouteTripLineScalarFieldEnum | RouteTripLineScalarFieldEnum[]
  }

  /**
   * RouteTripLine findMany
   */
  export type RouteTripLineFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RouteTripLine
     */
    select?: RouteTripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RouteTripLine
     */
    omit?: RouteTripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteTripLineInclude<ExtArgs> | null
    /**
     * Filter, which RouteTripLines to fetch.
     */
    where?: RouteTripLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RouteTripLines to fetch.
     */
    orderBy?: RouteTripLineOrderByWithRelationInput | RouteTripLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RouteTripLines.
     */
    cursor?: RouteTripLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RouteTripLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RouteTripLines.
     */
    skip?: number
    distinct?: RouteTripLineScalarFieldEnum | RouteTripLineScalarFieldEnum[]
  }

  /**
   * RouteTripLine create
   */
  export type RouteTripLineCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RouteTripLine
     */
    select?: RouteTripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RouteTripLine
     */
    omit?: RouteTripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteTripLineInclude<ExtArgs> | null
    /**
     * The data needed to create a RouteTripLine.
     */
    data: XOR<RouteTripLineCreateInput, RouteTripLineUncheckedCreateInput>
  }

  /**
   * RouteTripLine createMany
   */
  export type RouteTripLineCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RouteTripLines.
     */
    data: RouteTripLineCreateManyInput | RouteTripLineCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RouteTripLine createManyAndReturn
   */
  export type RouteTripLineCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RouteTripLine
     */
    select?: RouteTripLineSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RouteTripLine
     */
    omit?: RouteTripLineOmit<ExtArgs> | null
    /**
     * The data used to create many RouteTripLines.
     */
    data: RouteTripLineCreateManyInput | RouteTripLineCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteTripLineIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RouteTripLine update
   */
  export type RouteTripLineUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RouteTripLine
     */
    select?: RouteTripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RouteTripLine
     */
    omit?: RouteTripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteTripLineInclude<ExtArgs> | null
    /**
     * The data needed to update a RouteTripLine.
     */
    data: XOR<RouteTripLineUpdateInput, RouteTripLineUncheckedUpdateInput>
    /**
     * Choose, which RouteTripLine to update.
     */
    where: RouteTripLineWhereUniqueInput
  }

  /**
   * RouteTripLine updateMany
   */
  export type RouteTripLineUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RouteTripLines.
     */
    data: XOR<RouteTripLineUpdateManyMutationInput, RouteTripLineUncheckedUpdateManyInput>
    /**
     * Filter which RouteTripLines to update
     */
    where?: RouteTripLineWhereInput
    /**
     * Limit how many RouteTripLines to update.
     */
    limit?: number
  }

  /**
   * RouteTripLine updateManyAndReturn
   */
  export type RouteTripLineUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RouteTripLine
     */
    select?: RouteTripLineSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RouteTripLine
     */
    omit?: RouteTripLineOmit<ExtArgs> | null
    /**
     * The data used to update RouteTripLines.
     */
    data: XOR<RouteTripLineUpdateManyMutationInput, RouteTripLineUncheckedUpdateManyInput>
    /**
     * Filter which RouteTripLines to update
     */
    where?: RouteTripLineWhereInput
    /**
     * Limit how many RouteTripLines to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteTripLineIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * RouteTripLine upsert
   */
  export type RouteTripLineUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RouteTripLine
     */
    select?: RouteTripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RouteTripLine
     */
    omit?: RouteTripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteTripLineInclude<ExtArgs> | null
    /**
     * The filter to search for the RouteTripLine to update in case it exists.
     */
    where: RouteTripLineWhereUniqueInput
    /**
     * In case the RouteTripLine found by the `where` argument doesn't exist, create a new RouteTripLine with this data.
     */
    create: XOR<RouteTripLineCreateInput, RouteTripLineUncheckedCreateInput>
    /**
     * In case the RouteTripLine was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RouteTripLineUpdateInput, RouteTripLineUncheckedUpdateInput>
  }

  /**
   * RouteTripLine delete
   */
  export type RouteTripLineDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RouteTripLine
     */
    select?: RouteTripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RouteTripLine
     */
    omit?: RouteTripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteTripLineInclude<ExtArgs> | null
    /**
     * Filter which RouteTripLine to delete.
     */
    where: RouteTripLineWhereUniqueInput
  }

  /**
   * RouteTripLine deleteMany
   */
  export type RouteTripLineDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RouteTripLines to delete
     */
    where?: RouteTripLineWhereInput
    /**
     * Limit how many RouteTripLines to delete.
     */
    limit?: number
  }

  /**
   * RouteTripLine without action
   */
  export type RouteTripLineDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RouteTripLine
     */
    select?: RouteTripLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RouteTripLine
     */
    omit?: RouteTripLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RouteTripLineInclude<ExtArgs> | null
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
    city: 'city',
    region: 'region',
    code: 'code',
    quota: 'quota',
    isOpen: 'isOpen',
    eventId: 'eventId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type DestinationScalarFieldEnum = (typeof DestinationScalarFieldEnum)[keyof typeof DestinationScalarFieldEnum]


  export const BusScalarFieldEnum: {
    id: 'id',
    name: 'name',
    nopol: 'nopol',
    seats: 'seats',
    destinationId: 'destinationId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    armadaId: 'armadaId',
    transportGroupId: 'transportGroupId',
    status: 'status'
  };

  export type BusScalarFieldEnum = (typeof BusScalarFieldEnum)[keyof typeof BusScalarFieldEnum]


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


  export const TransportGroupScalarFieldEnum: {
    id: 'id',
    name: 'name',
    type: 'type',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TransportGroupScalarFieldEnum = (typeof TransportGroupScalarFieldEnum)[keyof typeof TransportGroupScalarFieldEnum]


  export const RouteScalarFieldEnum: {
    id: 'id',
    eventId: 'eventId',
    originId: 'originId',
    destinationId: 'destinationId',
    transportGroupId: 'transportGroupId',
    capacityTotal: 'capacityTotal',
    capacityUsed: 'capacityUsed',
    quota: 'quota',
    busId: 'busId',
    price: 'price',
    duration: 'duration',
    departureDate: 'departureDate',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type RouteScalarFieldEnum = (typeof RouteScalarFieldEnum)[keyof typeof RouteScalarFieldEnum]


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
    bookingType: 'bookingType',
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


  export const BookingSegmentScalarFieldEnum: {
    id: 'id',
    registrantId: 'registrantId',
    routeId: 'routeId',
    sequence: 'sequence'
  };

  export type BookingSegmentScalarFieldEnum = (typeof BookingSegmentScalarFieldEnum)[keyof typeof BookingSegmentScalarFieldEnum]


  export const WaitingListScalarFieldEnum: {
    id: 'id',
    registrantId: 'registrantId',
    originId: 'originId',
    destinationId: 'destinationId',
    eventId: 'eventId',
    requiredRouteIds: 'requiredRouteIds',
    status: 'status',
    createdAt: 'createdAt'
  };

  export type WaitingListScalarFieldEnum = (typeof WaitingListScalarFieldEnum)[keyof typeof WaitingListScalarFieldEnum]


  export const TripLineScalarFieldEnum: {
    id: 'id',
    name: 'name',
    eventId: 'eventId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TripLineScalarFieldEnum = (typeof TripLineScalarFieldEnum)[keyof typeof TripLineScalarFieldEnum]


  export const TripLineStopScalarFieldEnum: {
    id: 'id',
    tripLineId: 'tripLineId',
    destinationId: 'destinationId',
    stopOrder: 'stopOrder'
  };

  export type TripLineStopScalarFieldEnum = (typeof TripLineStopScalarFieldEnum)[keyof typeof TripLineStopScalarFieldEnum]


  export const RouteTripLineScalarFieldEnum: {
    id: 'id',
    routeId: 'routeId',
    tripLineId: 'tripLineId'
  };

  export type RouteTripLineScalarFieldEnum = (typeof RouteTripLineScalarFieldEnum)[keyof typeof RouteTripLineScalarFieldEnum]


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
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'BookingType'
   */
  export type EnumBookingTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BookingType'>
    


  /**
   * Reference to a field of type 'BookingType[]'
   */
  export type ListEnumBookingTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BookingType[]'>
    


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
    routes?: RouteListRelationFilter
    registrants?: RegistrantListRelationFilter
    tripLines?: TripLineListRelationFilter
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
    routes?: RouteOrderByRelationAggregateInput
    registrants?: RegistrantOrderByRelationAggregateInput
    tripLines?: TripLineOrderByRelationAggregateInput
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
    routes?: RouteListRelationFilter
    registrants?: RegistrantListRelationFilter
    tripLines?: TripLineListRelationFilter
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
    city?: StringNullableFilter<"Destination"> | string | null
    region?: StringNullableFilter<"Destination"> | string | null
    code?: StringNullableFilter<"Destination"> | string | null
    quota?: IntFilter<"Destination"> | number
    isOpen?: BoolFilter<"Destination"> | boolean
    eventId?: IntFilter<"Destination"> | number
    createdAt?: DateTimeFilter<"Destination"> | Date | string
    updatedAt?: DateTimeFilter<"Destination"> | Date | string
    event?: XOR<EventScalarRelationFilter, EventWhereInput>
    Armada?: ArmadaListRelationFilter
    buses?: BusListRelationFilter
    routesFrom?: RouteListRelationFilter
    routesTo?: RouteListRelationFilter
    tripLineStops?: TripLineStopListRelationFilter
  }

  export type DestinationOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    city?: SortOrderInput | SortOrder
    region?: SortOrderInput | SortOrder
    code?: SortOrderInput | SortOrder
    quota?: SortOrder
    isOpen?: SortOrder
    eventId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    event?: EventOrderByWithRelationInput
    Armada?: ArmadaOrderByRelationAggregateInput
    buses?: BusOrderByRelationAggregateInput
    routesFrom?: RouteOrderByRelationAggregateInput
    routesTo?: RouteOrderByRelationAggregateInput
    tripLineStops?: TripLineStopOrderByRelationAggregateInput
  }

  export type DestinationWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    code?: string
    AND?: DestinationWhereInput | DestinationWhereInput[]
    OR?: DestinationWhereInput[]
    NOT?: DestinationWhereInput | DestinationWhereInput[]
    name?: StringFilter<"Destination"> | string
    city?: StringNullableFilter<"Destination"> | string | null
    region?: StringNullableFilter<"Destination"> | string | null
    quota?: IntFilter<"Destination"> | number
    isOpen?: BoolFilter<"Destination"> | boolean
    eventId?: IntFilter<"Destination"> | number
    createdAt?: DateTimeFilter<"Destination"> | Date | string
    updatedAt?: DateTimeFilter<"Destination"> | Date | string
    event?: XOR<EventScalarRelationFilter, EventWhereInput>
    Armada?: ArmadaListRelationFilter
    buses?: BusListRelationFilter
    routesFrom?: RouteListRelationFilter
    routesTo?: RouteListRelationFilter
    tripLineStops?: TripLineStopListRelationFilter
  }, "id" | "code">

  export type DestinationOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    city?: SortOrderInput | SortOrder
    region?: SortOrderInput | SortOrder
    code?: SortOrderInput | SortOrder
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
    city?: StringNullableWithAggregatesFilter<"Destination"> | string | null
    region?: StringNullableWithAggregatesFilter<"Destination"> | string | null
    code?: StringNullableWithAggregatesFilter<"Destination"> | string | null
    quota?: IntWithAggregatesFilter<"Destination"> | number
    isOpen?: BoolWithAggregatesFilter<"Destination"> | boolean
    eventId?: IntWithAggregatesFilter<"Destination"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Destination"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Destination"> | Date | string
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
    armadaId?: IntNullableFilter<"Bus"> | number | null
    transportGroupId?: IntNullableFilter<"Bus"> | number | null
    status?: StringFilter<"Bus"> | string
    Armada?: XOR<ArmadaNullableScalarRelationFilter, ArmadaWhereInput> | null
    transportGroup?: XOR<TransportGroupNullableScalarRelationFilter, TransportGroupWhereInput> | null
    destination?: XOR<DestinationScalarRelationFilter, DestinationWhereInput>
    registrants?: RegistrantListRelationFilter
    routes?: RouteListRelationFilter
  }

  export type BusOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    nopol?: SortOrder
    seats?: SortOrder
    destinationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    armadaId?: SortOrderInput | SortOrder
    transportGroupId?: SortOrderInput | SortOrder
    status?: SortOrder
    Armada?: ArmadaOrderByWithRelationInput
    transportGroup?: TransportGroupOrderByWithRelationInput
    destination?: DestinationOrderByWithRelationInput
    registrants?: RegistrantOrderByRelationAggregateInput
    routes?: RouteOrderByRelationAggregateInput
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
    armadaId?: IntNullableFilter<"Bus"> | number | null
    transportGroupId?: IntNullableFilter<"Bus"> | number | null
    status?: StringFilter<"Bus"> | string
    Armada?: XOR<ArmadaNullableScalarRelationFilter, ArmadaWhereInput> | null
    transportGroup?: XOR<TransportGroupNullableScalarRelationFilter, TransportGroupWhereInput> | null
    destination?: XOR<DestinationScalarRelationFilter, DestinationWhereInput>
    registrants?: RegistrantListRelationFilter
    routes?: RouteListRelationFilter
  }, "id" | "nopol">

  export type BusOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    nopol?: SortOrder
    seats?: SortOrder
    destinationId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    armadaId?: SortOrderInput | SortOrder
    transportGroupId?: SortOrderInput | SortOrder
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
    armadaId?: IntNullableWithAggregatesFilter<"Bus"> | number | null
    transportGroupId?: IntNullableWithAggregatesFilter<"Bus"> | number | null
    status?: StringWithAggregatesFilter<"Bus"> | string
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
    Destination?: XOR<DestinationScalarRelationFilter, DestinationWhereInput>
    Bus?: BusListRelationFilter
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
    Destination?: DestinationOrderByWithRelationInput
    Bus?: BusOrderByRelationAggregateInput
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
    Destination?: XOR<DestinationScalarRelationFilter, DestinationWhereInput>
    Bus?: BusListRelationFilter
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

  export type TransportGroupWhereInput = {
    AND?: TransportGroupWhereInput | TransportGroupWhereInput[]
    OR?: TransportGroupWhereInput[]
    NOT?: TransportGroupWhereInput | TransportGroupWhereInput[]
    id?: IntFilter<"TransportGroup"> | number
    name?: StringFilter<"TransportGroup"> | string
    type?: StringFilter<"TransportGroup"> | string
    createdAt?: DateTimeFilter<"TransportGroup"> | Date | string
    updatedAt?: DateTimeFilter<"TransportGroup"> | Date | string
    routes?: RouteListRelationFilter
    buses?: BusListRelationFilter
  }

  export type TransportGroupOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    routes?: RouteOrderByRelationAggregateInput
    buses?: BusOrderByRelationAggregateInput
  }

  export type TransportGroupWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: TransportGroupWhereInput | TransportGroupWhereInput[]
    OR?: TransportGroupWhereInput[]
    NOT?: TransportGroupWhereInput | TransportGroupWhereInput[]
    name?: StringFilter<"TransportGroup"> | string
    type?: StringFilter<"TransportGroup"> | string
    createdAt?: DateTimeFilter<"TransportGroup"> | Date | string
    updatedAt?: DateTimeFilter<"TransportGroup"> | Date | string
    routes?: RouteListRelationFilter
    buses?: BusListRelationFilter
  }, "id">

  export type TransportGroupOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TransportGroupCountOrderByAggregateInput
    _avg?: TransportGroupAvgOrderByAggregateInput
    _max?: TransportGroupMaxOrderByAggregateInput
    _min?: TransportGroupMinOrderByAggregateInput
    _sum?: TransportGroupSumOrderByAggregateInput
  }

  export type TransportGroupScalarWhereWithAggregatesInput = {
    AND?: TransportGroupScalarWhereWithAggregatesInput | TransportGroupScalarWhereWithAggregatesInput[]
    OR?: TransportGroupScalarWhereWithAggregatesInput[]
    NOT?: TransportGroupScalarWhereWithAggregatesInput | TransportGroupScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"TransportGroup"> | number
    name?: StringWithAggregatesFilter<"TransportGroup"> | string
    type?: StringWithAggregatesFilter<"TransportGroup"> | string
    createdAt?: DateTimeWithAggregatesFilter<"TransportGroup"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"TransportGroup"> | Date | string
  }

  export type RouteWhereInput = {
    AND?: RouteWhereInput | RouteWhereInput[]
    OR?: RouteWhereInput[]
    NOT?: RouteWhereInput | RouteWhereInput[]
    id?: IntFilter<"Route"> | number
    eventId?: IntFilter<"Route"> | number
    originId?: IntFilter<"Route"> | number
    destinationId?: IntFilter<"Route"> | number
    transportGroupId?: IntFilter<"Route"> | number
    capacityTotal?: IntFilter<"Route"> | number
    capacityUsed?: IntFilter<"Route"> | number
    quota?: IntFilter<"Route"> | number
    busId?: IntNullableFilter<"Route"> | number | null
    price?: DecimalFilter<"Route"> | Decimal | DecimalJsLike | number | string
    duration?: IntNullableFilter<"Route"> | number | null
    departureDate?: DateTimeNullableFilter<"Route"> | Date | string | null
    isActive?: BoolFilter<"Route"> | boolean
    createdAt?: DateTimeFilter<"Route"> | Date | string
    updatedAt?: DateTimeFilter<"Route"> | Date | string
    event?: XOR<EventScalarRelationFilter, EventWhereInput>
    transportGroup?: XOR<TransportGroupScalarRelationFilter, TransportGroupWhereInput>
    bus?: XOR<BusNullableScalarRelationFilter, BusWhereInput> | null
    origin?: XOR<DestinationScalarRelationFilter, DestinationWhereInput>
    destination?: XOR<DestinationScalarRelationFilter, DestinationWhereInput>
    segments?: BookingSegmentListRelationFilter
    tripLines?: RouteTripLineListRelationFilter
  }

  export type RouteOrderByWithRelationInput = {
    id?: SortOrder
    eventId?: SortOrder
    originId?: SortOrder
    destinationId?: SortOrder
    transportGroupId?: SortOrder
    capacityTotal?: SortOrder
    capacityUsed?: SortOrder
    quota?: SortOrder
    busId?: SortOrderInput | SortOrder
    price?: SortOrder
    duration?: SortOrderInput | SortOrder
    departureDate?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    event?: EventOrderByWithRelationInput
    transportGroup?: TransportGroupOrderByWithRelationInput
    bus?: BusOrderByWithRelationInput
    origin?: DestinationOrderByWithRelationInput
    destination?: DestinationOrderByWithRelationInput
    segments?: BookingSegmentOrderByRelationAggregateInput
    tripLines?: RouteTripLineOrderByRelationAggregateInput
  }

  export type RouteWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    eventId_originId_destinationId_transportGroupId_busId?: RouteEventIdOriginIdDestinationIdTransportGroupIdBusIdCompoundUniqueInput
    AND?: RouteWhereInput | RouteWhereInput[]
    OR?: RouteWhereInput[]
    NOT?: RouteWhereInput | RouteWhereInput[]
    eventId?: IntFilter<"Route"> | number
    originId?: IntFilter<"Route"> | number
    destinationId?: IntFilter<"Route"> | number
    transportGroupId?: IntFilter<"Route"> | number
    capacityTotal?: IntFilter<"Route"> | number
    capacityUsed?: IntFilter<"Route"> | number
    quota?: IntFilter<"Route"> | number
    busId?: IntNullableFilter<"Route"> | number | null
    price?: DecimalFilter<"Route"> | Decimal | DecimalJsLike | number | string
    duration?: IntNullableFilter<"Route"> | number | null
    departureDate?: DateTimeNullableFilter<"Route"> | Date | string | null
    isActive?: BoolFilter<"Route"> | boolean
    createdAt?: DateTimeFilter<"Route"> | Date | string
    updatedAt?: DateTimeFilter<"Route"> | Date | string
    event?: XOR<EventScalarRelationFilter, EventWhereInput>
    transportGroup?: XOR<TransportGroupScalarRelationFilter, TransportGroupWhereInput>
    bus?: XOR<BusNullableScalarRelationFilter, BusWhereInput> | null
    origin?: XOR<DestinationScalarRelationFilter, DestinationWhereInput>
    destination?: XOR<DestinationScalarRelationFilter, DestinationWhereInput>
    segments?: BookingSegmentListRelationFilter
    tripLines?: RouteTripLineListRelationFilter
  }, "id" | "eventId_originId_destinationId_transportGroupId_busId">

  export type RouteOrderByWithAggregationInput = {
    id?: SortOrder
    eventId?: SortOrder
    originId?: SortOrder
    destinationId?: SortOrder
    transportGroupId?: SortOrder
    capacityTotal?: SortOrder
    capacityUsed?: SortOrder
    quota?: SortOrder
    busId?: SortOrderInput | SortOrder
    price?: SortOrder
    duration?: SortOrderInput | SortOrder
    departureDate?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: RouteCountOrderByAggregateInput
    _avg?: RouteAvgOrderByAggregateInput
    _max?: RouteMaxOrderByAggregateInput
    _min?: RouteMinOrderByAggregateInput
    _sum?: RouteSumOrderByAggregateInput
  }

  export type RouteScalarWhereWithAggregatesInput = {
    AND?: RouteScalarWhereWithAggregatesInput | RouteScalarWhereWithAggregatesInput[]
    OR?: RouteScalarWhereWithAggregatesInput[]
    NOT?: RouteScalarWhereWithAggregatesInput | RouteScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Route"> | number
    eventId?: IntWithAggregatesFilter<"Route"> | number
    originId?: IntWithAggregatesFilter<"Route"> | number
    destinationId?: IntWithAggregatesFilter<"Route"> | number
    transportGroupId?: IntWithAggregatesFilter<"Route"> | number
    capacityTotal?: IntWithAggregatesFilter<"Route"> | number
    capacityUsed?: IntWithAggregatesFilter<"Route"> | number
    quota?: IntWithAggregatesFilter<"Route"> | number
    busId?: IntNullableWithAggregatesFilter<"Route"> | number | null
    price?: DecimalWithAggregatesFilter<"Route"> | Decimal | DecimalJsLike | number | string
    duration?: IntNullableWithAggregatesFilter<"Route"> | number | null
    departureDate?: DateTimeNullableWithAggregatesFilter<"Route"> | Date | string | null
    isActive?: BoolWithAggregatesFilter<"Route"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Route"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Route"> | Date | string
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
    bookingType?: EnumBookingTypeFilter<"Registrant"> | $Enums.BookingType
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
    segments?: BookingSegmentListRelationFilter
    waitingListEntry?: XOR<WaitingListNullableScalarRelationFilter, WaitingListWhereInput> | null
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
    bookingType?: SortOrder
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
    segments?: BookingSegmentOrderByRelationAggregateInput
    waitingListEntry?: WaitingListOrderByWithRelationInput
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
    bookingType?: EnumBookingTypeFilter<"Registrant"> | $Enums.BookingType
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
    segments?: BookingSegmentListRelationFilter
    waitingListEntry?: XOR<WaitingListNullableScalarRelationFilter, WaitingListWhereInput> | null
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
    bookingType?: SortOrder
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
    bookingType?: EnumBookingTypeWithAggregatesFilter<"Registrant"> | $Enums.BookingType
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

  export type BookingSegmentWhereInput = {
    AND?: BookingSegmentWhereInput | BookingSegmentWhereInput[]
    OR?: BookingSegmentWhereInput[]
    NOT?: BookingSegmentWhereInput | BookingSegmentWhereInput[]
    id?: StringFilter<"BookingSegment"> | string
    registrantId?: StringFilter<"BookingSegment"> | string
    routeId?: IntFilter<"BookingSegment"> | number
    sequence?: IntFilter<"BookingSegment"> | number
    registrant?: XOR<RegistrantScalarRelationFilter, RegistrantWhereInput>
    route?: XOR<RouteScalarRelationFilter, RouteWhereInput>
  }

  export type BookingSegmentOrderByWithRelationInput = {
    id?: SortOrder
    registrantId?: SortOrder
    routeId?: SortOrder
    sequence?: SortOrder
    registrant?: RegistrantOrderByWithRelationInput
    route?: RouteOrderByWithRelationInput
  }

  export type BookingSegmentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    registrantId_routeId?: BookingSegmentRegistrantIdRouteIdCompoundUniqueInput
    AND?: BookingSegmentWhereInput | BookingSegmentWhereInput[]
    OR?: BookingSegmentWhereInput[]
    NOT?: BookingSegmentWhereInput | BookingSegmentWhereInput[]
    registrantId?: StringFilter<"BookingSegment"> | string
    routeId?: IntFilter<"BookingSegment"> | number
    sequence?: IntFilter<"BookingSegment"> | number
    registrant?: XOR<RegistrantScalarRelationFilter, RegistrantWhereInput>
    route?: XOR<RouteScalarRelationFilter, RouteWhereInput>
  }, "id" | "registrantId_routeId">

  export type BookingSegmentOrderByWithAggregationInput = {
    id?: SortOrder
    registrantId?: SortOrder
    routeId?: SortOrder
    sequence?: SortOrder
    _count?: BookingSegmentCountOrderByAggregateInput
    _avg?: BookingSegmentAvgOrderByAggregateInput
    _max?: BookingSegmentMaxOrderByAggregateInput
    _min?: BookingSegmentMinOrderByAggregateInput
    _sum?: BookingSegmentSumOrderByAggregateInput
  }

  export type BookingSegmentScalarWhereWithAggregatesInput = {
    AND?: BookingSegmentScalarWhereWithAggregatesInput | BookingSegmentScalarWhereWithAggregatesInput[]
    OR?: BookingSegmentScalarWhereWithAggregatesInput[]
    NOT?: BookingSegmentScalarWhereWithAggregatesInput | BookingSegmentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"BookingSegment"> | string
    registrantId?: StringWithAggregatesFilter<"BookingSegment"> | string
    routeId?: IntWithAggregatesFilter<"BookingSegment"> | number
    sequence?: IntWithAggregatesFilter<"BookingSegment"> | number
  }

  export type WaitingListWhereInput = {
    AND?: WaitingListWhereInput | WaitingListWhereInput[]
    OR?: WaitingListWhereInput[]
    NOT?: WaitingListWhereInput | WaitingListWhereInput[]
    id?: StringFilter<"WaitingList"> | string
    registrantId?: StringFilter<"WaitingList"> | string
    originId?: IntFilter<"WaitingList"> | number
    destinationId?: IntFilter<"WaitingList"> | number
    eventId?: IntFilter<"WaitingList"> | number
    requiredRouteIds?: IntNullableListFilter<"WaitingList">
    status?: StringFilter<"WaitingList"> | string
    createdAt?: DateTimeFilter<"WaitingList"> | Date | string
    registrant?: XOR<RegistrantScalarRelationFilter, RegistrantWhereInput>
  }

  export type WaitingListOrderByWithRelationInput = {
    id?: SortOrder
    registrantId?: SortOrder
    originId?: SortOrder
    destinationId?: SortOrder
    eventId?: SortOrder
    requiredRouteIds?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    registrant?: RegistrantOrderByWithRelationInput
  }

  export type WaitingListWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    registrantId?: string
    AND?: WaitingListWhereInput | WaitingListWhereInput[]
    OR?: WaitingListWhereInput[]
    NOT?: WaitingListWhereInput | WaitingListWhereInput[]
    originId?: IntFilter<"WaitingList"> | number
    destinationId?: IntFilter<"WaitingList"> | number
    eventId?: IntFilter<"WaitingList"> | number
    requiredRouteIds?: IntNullableListFilter<"WaitingList">
    status?: StringFilter<"WaitingList"> | string
    createdAt?: DateTimeFilter<"WaitingList"> | Date | string
    registrant?: XOR<RegistrantScalarRelationFilter, RegistrantWhereInput>
  }, "id" | "registrantId">

  export type WaitingListOrderByWithAggregationInput = {
    id?: SortOrder
    registrantId?: SortOrder
    originId?: SortOrder
    destinationId?: SortOrder
    eventId?: SortOrder
    requiredRouteIds?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    _count?: WaitingListCountOrderByAggregateInput
    _avg?: WaitingListAvgOrderByAggregateInput
    _max?: WaitingListMaxOrderByAggregateInput
    _min?: WaitingListMinOrderByAggregateInput
    _sum?: WaitingListSumOrderByAggregateInput
  }

  export type WaitingListScalarWhereWithAggregatesInput = {
    AND?: WaitingListScalarWhereWithAggregatesInput | WaitingListScalarWhereWithAggregatesInput[]
    OR?: WaitingListScalarWhereWithAggregatesInput[]
    NOT?: WaitingListScalarWhereWithAggregatesInput | WaitingListScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WaitingList"> | string
    registrantId?: StringWithAggregatesFilter<"WaitingList"> | string
    originId?: IntWithAggregatesFilter<"WaitingList"> | number
    destinationId?: IntWithAggregatesFilter<"WaitingList"> | number
    eventId?: IntWithAggregatesFilter<"WaitingList"> | number
    requiredRouteIds?: IntNullableListFilter<"WaitingList">
    status?: StringWithAggregatesFilter<"WaitingList"> | string
    createdAt?: DateTimeWithAggregatesFilter<"WaitingList"> | Date | string
  }

  export type TripLineWhereInput = {
    AND?: TripLineWhereInput | TripLineWhereInput[]
    OR?: TripLineWhereInput[]
    NOT?: TripLineWhereInput | TripLineWhereInput[]
    id?: IntFilter<"TripLine"> | number
    name?: StringFilter<"TripLine"> | string
    eventId?: IntFilter<"TripLine"> | number
    createdAt?: DateTimeFilter<"TripLine"> | Date | string
    updatedAt?: DateTimeFilter<"TripLine"> | Date | string
    event?: XOR<EventScalarRelationFilter, EventWhereInput>
    stops?: TripLineStopListRelationFilter
    routes?: RouteTripLineListRelationFilter
  }

  export type TripLineOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    eventId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    event?: EventOrderByWithRelationInput
    stops?: TripLineStopOrderByRelationAggregateInput
    routes?: RouteTripLineOrderByRelationAggregateInput
  }

  export type TripLineWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: TripLineWhereInput | TripLineWhereInput[]
    OR?: TripLineWhereInput[]
    NOT?: TripLineWhereInput | TripLineWhereInput[]
    name?: StringFilter<"TripLine"> | string
    eventId?: IntFilter<"TripLine"> | number
    createdAt?: DateTimeFilter<"TripLine"> | Date | string
    updatedAt?: DateTimeFilter<"TripLine"> | Date | string
    event?: XOR<EventScalarRelationFilter, EventWhereInput>
    stops?: TripLineStopListRelationFilter
    routes?: RouteTripLineListRelationFilter
  }, "id">

  export type TripLineOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    eventId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TripLineCountOrderByAggregateInput
    _avg?: TripLineAvgOrderByAggregateInput
    _max?: TripLineMaxOrderByAggregateInput
    _min?: TripLineMinOrderByAggregateInput
    _sum?: TripLineSumOrderByAggregateInput
  }

  export type TripLineScalarWhereWithAggregatesInput = {
    AND?: TripLineScalarWhereWithAggregatesInput | TripLineScalarWhereWithAggregatesInput[]
    OR?: TripLineScalarWhereWithAggregatesInput[]
    NOT?: TripLineScalarWhereWithAggregatesInput | TripLineScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"TripLine"> | number
    name?: StringWithAggregatesFilter<"TripLine"> | string
    eventId?: IntWithAggregatesFilter<"TripLine"> | number
    createdAt?: DateTimeWithAggregatesFilter<"TripLine"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"TripLine"> | Date | string
  }

  export type TripLineStopWhereInput = {
    AND?: TripLineStopWhereInput | TripLineStopWhereInput[]
    OR?: TripLineStopWhereInput[]
    NOT?: TripLineStopWhereInput | TripLineStopWhereInput[]
    id?: IntFilter<"TripLineStop"> | number
    tripLineId?: IntFilter<"TripLineStop"> | number
    destinationId?: IntFilter<"TripLineStop"> | number
    stopOrder?: IntFilter<"TripLineStop"> | number
    tripLine?: XOR<TripLineScalarRelationFilter, TripLineWhereInput>
    destination?: XOR<DestinationScalarRelationFilter, DestinationWhereInput>
  }

  export type TripLineStopOrderByWithRelationInput = {
    id?: SortOrder
    tripLineId?: SortOrder
    destinationId?: SortOrder
    stopOrder?: SortOrder
    tripLine?: TripLineOrderByWithRelationInput
    destination?: DestinationOrderByWithRelationInput
  }

  export type TripLineStopWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    tripLineId_stopOrder?: TripLineStopTripLineIdStopOrderCompoundUniqueInput
    tripLineId_destinationId?: TripLineStopTripLineIdDestinationIdCompoundUniqueInput
    AND?: TripLineStopWhereInput | TripLineStopWhereInput[]
    OR?: TripLineStopWhereInput[]
    NOT?: TripLineStopWhereInput | TripLineStopWhereInput[]
    tripLineId?: IntFilter<"TripLineStop"> | number
    destinationId?: IntFilter<"TripLineStop"> | number
    stopOrder?: IntFilter<"TripLineStop"> | number
    tripLine?: XOR<TripLineScalarRelationFilter, TripLineWhereInput>
    destination?: XOR<DestinationScalarRelationFilter, DestinationWhereInput>
  }, "id" | "tripLineId_stopOrder" | "tripLineId_destinationId">

  export type TripLineStopOrderByWithAggregationInput = {
    id?: SortOrder
    tripLineId?: SortOrder
    destinationId?: SortOrder
    stopOrder?: SortOrder
    _count?: TripLineStopCountOrderByAggregateInput
    _avg?: TripLineStopAvgOrderByAggregateInput
    _max?: TripLineStopMaxOrderByAggregateInput
    _min?: TripLineStopMinOrderByAggregateInput
    _sum?: TripLineStopSumOrderByAggregateInput
  }

  export type TripLineStopScalarWhereWithAggregatesInput = {
    AND?: TripLineStopScalarWhereWithAggregatesInput | TripLineStopScalarWhereWithAggregatesInput[]
    OR?: TripLineStopScalarWhereWithAggregatesInput[]
    NOT?: TripLineStopScalarWhereWithAggregatesInput | TripLineStopScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"TripLineStop"> | number
    tripLineId?: IntWithAggregatesFilter<"TripLineStop"> | number
    destinationId?: IntWithAggregatesFilter<"TripLineStop"> | number
    stopOrder?: IntWithAggregatesFilter<"TripLineStop"> | number
  }

  export type RouteTripLineWhereInput = {
    AND?: RouteTripLineWhereInput | RouteTripLineWhereInput[]
    OR?: RouteTripLineWhereInput[]
    NOT?: RouteTripLineWhereInput | RouteTripLineWhereInput[]
    id?: IntFilter<"RouteTripLine"> | number
    routeId?: IntFilter<"RouteTripLine"> | number
    tripLineId?: IntFilter<"RouteTripLine"> | number
    route?: XOR<RouteScalarRelationFilter, RouteWhereInput>
    tripLine?: XOR<TripLineScalarRelationFilter, TripLineWhereInput>
  }

  export type RouteTripLineOrderByWithRelationInput = {
    id?: SortOrder
    routeId?: SortOrder
    tripLineId?: SortOrder
    route?: RouteOrderByWithRelationInput
    tripLine?: TripLineOrderByWithRelationInput
  }

  export type RouteTripLineWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    routeId_tripLineId?: RouteTripLineRouteIdTripLineIdCompoundUniqueInput
    AND?: RouteTripLineWhereInput | RouteTripLineWhereInput[]
    OR?: RouteTripLineWhereInput[]
    NOT?: RouteTripLineWhereInput | RouteTripLineWhereInput[]
    routeId?: IntFilter<"RouteTripLine"> | number
    tripLineId?: IntFilter<"RouteTripLine"> | number
    route?: XOR<RouteScalarRelationFilter, RouteWhereInput>
    tripLine?: XOR<TripLineScalarRelationFilter, TripLineWhereInput>
  }, "id" | "routeId_tripLineId">

  export type RouteTripLineOrderByWithAggregationInput = {
    id?: SortOrder
    routeId?: SortOrder
    tripLineId?: SortOrder
    _count?: RouteTripLineCountOrderByAggregateInput
    _avg?: RouteTripLineAvgOrderByAggregateInput
    _max?: RouteTripLineMaxOrderByAggregateInput
    _min?: RouteTripLineMinOrderByAggregateInput
    _sum?: RouteTripLineSumOrderByAggregateInput
  }

  export type RouteTripLineScalarWhereWithAggregatesInput = {
    AND?: RouteTripLineScalarWhereWithAggregatesInput | RouteTripLineScalarWhereWithAggregatesInput[]
    OR?: RouteTripLineScalarWhereWithAggregatesInput[]
    NOT?: RouteTripLineScalarWhereWithAggregatesInput | RouteTripLineScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"RouteTripLine"> | number
    routeId?: IntWithAggregatesFilter<"RouteTripLine"> | number
    tripLineId?: IntWithAggregatesFilter<"RouteTripLine"> | number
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
    routes?: RouteCreateNestedManyWithoutEventInput
    registrants?: RegistrantCreateNestedManyWithoutEventInput
    tripLines?: TripLineCreateNestedManyWithoutEventInput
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
    routes?: RouteUncheckedCreateNestedManyWithoutEventInput
    registrants?: RegistrantUncheckedCreateNestedManyWithoutEventInput
    tripLines?: TripLineUncheckedCreateNestedManyWithoutEventInput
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
    routes?: RouteUpdateManyWithoutEventNestedInput
    registrants?: RegistrantUpdateManyWithoutEventNestedInput
    tripLines?: TripLineUpdateManyWithoutEventNestedInput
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
    routes?: RouteUncheckedUpdateManyWithoutEventNestedInput
    registrants?: RegistrantUncheckedUpdateManyWithoutEventNestedInput
    tripLines?: TripLineUncheckedUpdateManyWithoutEventNestedInput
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
    city?: string | null
    region?: string | null
    code?: string | null
    quota: number
    isOpen?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    event: EventCreateNestedOneWithoutDestinationsInput
    Armada?: ArmadaCreateNestedManyWithoutDestinationInput
    buses?: BusCreateNestedManyWithoutDestinationInput
    routesFrom?: RouteCreateNestedManyWithoutOriginInput
    routesTo?: RouteCreateNestedManyWithoutDestinationInput
    tripLineStops?: TripLineStopCreateNestedManyWithoutDestinationInput
  }

  export type DestinationUncheckedCreateInput = {
    id?: number
    name: string
    city?: string | null
    region?: string | null
    code?: string | null
    quota: number
    isOpen?: boolean
    eventId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    Armada?: ArmadaUncheckedCreateNestedManyWithoutDestinationInput
    buses?: BusUncheckedCreateNestedManyWithoutDestinationInput
    routesFrom?: RouteUncheckedCreateNestedManyWithoutOriginInput
    routesTo?: RouteUncheckedCreateNestedManyWithoutDestinationInput
    tripLineStops?: TripLineStopUncheckedCreateNestedManyWithoutDestinationInput
  }

  export type DestinationUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    city?: NullableStringFieldUpdateOperationsInput | string | null
    region?: NullableStringFieldUpdateOperationsInput | string | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    event?: EventUpdateOneRequiredWithoutDestinationsNestedInput
    Armada?: ArmadaUpdateManyWithoutDestinationNestedInput
    buses?: BusUpdateManyWithoutDestinationNestedInput
    routesFrom?: RouteUpdateManyWithoutOriginNestedInput
    routesTo?: RouteUpdateManyWithoutDestinationNestedInput
    tripLineStops?: TripLineStopUpdateManyWithoutDestinationNestedInput
  }

  export type DestinationUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    city?: NullableStringFieldUpdateOperationsInput | string | null
    region?: NullableStringFieldUpdateOperationsInput | string | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    eventId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Armada?: ArmadaUncheckedUpdateManyWithoutDestinationNestedInput
    buses?: BusUncheckedUpdateManyWithoutDestinationNestedInput
    routesFrom?: RouteUncheckedUpdateManyWithoutOriginNestedInput
    routesTo?: RouteUncheckedUpdateManyWithoutDestinationNestedInput
    tripLineStops?: TripLineStopUncheckedUpdateManyWithoutDestinationNestedInput
  }

  export type DestinationCreateManyInput = {
    id?: number
    name: string
    city?: string | null
    region?: string | null
    code?: string | null
    quota: number
    isOpen?: boolean
    eventId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DestinationUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    city?: NullableStringFieldUpdateOperationsInput | string | null
    region?: NullableStringFieldUpdateOperationsInput | string | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DestinationUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    city?: NullableStringFieldUpdateOperationsInput | string | null
    region?: NullableStringFieldUpdateOperationsInput | string | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    eventId?: IntFieldUpdateOperationsInput | number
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
    Armada?: ArmadaCreateNestedOneWithoutBusInput
    transportGroup?: TransportGroupCreateNestedOneWithoutBusesInput
    destination: DestinationCreateNestedOneWithoutBusesInput
    registrants?: RegistrantCreateNestedManyWithoutBusInput
    routes?: RouteCreateNestedManyWithoutBusInput
  }

  export type BusUncheckedCreateInput = {
    id?: number
    name: string
    nopol: string
    seats: number
    destinationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    armadaId?: number | null
    transportGroupId?: number | null
    status?: string
    registrants?: RegistrantUncheckedCreateNestedManyWithoutBusInput
    routes?: RouteUncheckedCreateNestedManyWithoutBusInput
  }

  export type BusUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    Armada?: ArmadaUpdateOneWithoutBusNestedInput
    transportGroup?: TransportGroupUpdateOneWithoutBusesNestedInput
    destination?: DestinationUpdateOneRequiredWithoutBusesNestedInput
    registrants?: RegistrantUpdateManyWithoutBusNestedInput
    routes?: RouteUpdateManyWithoutBusNestedInput
  }

  export type BusUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    armadaId?: NullableIntFieldUpdateOperationsInput | number | null
    transportGroupId?: NullableIntFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    registrants?: RegistrantUncheckedUpdateManyWithoutBusNestedInput
    routes?: RouteUncheckedUpdateManyWithoutBusNestedInput
  }

  export type BusCreateManyInput = {
    id?: number
    name: string
    nopol: string
    seats: number
    destinationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    armadaId?: number | null
    transportGroupId?: number | null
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
    armadaId?: NullableIntFieldUpdateOperationsInput | number | null
    transportGroupId?: NullableIntFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
  }

  export type ArmadaCreateInput = {
    name: string
    address?: string | null
    phone?: string | null
    terminal?: string | null
    status?: boolean
    createdAt?: Date | string
    updatedAt: Date | string
    Destination: DestinationCreateNestedOneWithoutArmadaInput
    Bus?: BusCreateNestedManyWithoutArmadaInput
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
    updatedAt: Date | string
    Bus?: BusUncheckedCreateNestedManyWithoutArmadaInput
  }

  export type ArmadaUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    terminal?: NullableStringFieldUpdateOperationsInput | string | null
    status?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Destination?: DestinationUpdateOneRequiredWithoutArmadaNestedInput
    Bus?: BusUpdateManyWithoutArmadaNestedInput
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
    Bus?: BusUncheckedUpdateManyWithoutArmadaNestedInput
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
    updatedAt: Date | string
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

  export type TransportGroupCreateInput = {
    name: string
    type: string
    createdAt?: Date | string
    updatedAt?: Date | string
    routes?: RouteCreateNestedManyWithoutTransportGroupInput
    buses?: BusCreateNestedManyWithoutTransportGroupInput
  }

  export type TransportGroupUncheckedCreateInput = {
    id?: number
    name: string
    type: string
    createdAt?: Date | string
    updatedAt?: Date | string
    routes?: RouteUncheckedCreateNestedManyWithoutTransportGroupInput
    buses?: BusUncheckedCreateNestedManyWithoutTransportGroupInput
  }

  export type TransportGroupUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    routes?: RouteUpdateManyWithoutTransportGroupNestedInput
    buses?: BusUpdateManyWithoutTransportGroupNestedInput
  }

  export type TransportGroupUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    routes?: RouteUncheckedUpdateManyWithoutTransportGroupNestedInput
    buses?: BusUncheckedUpdateManyWithoutTransportGroupNestedInput
  }

  export type TransportGroupCreateManyInput = {
    id?: number
    name: string
    type: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransportGroupUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransportGroupUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RouteCreateInput = {
    capacityTotal?: number
    capacityUsed?: number
    quota?: number
    price?: Decimal | DecimalJsLike | number | string
    duration?: number | null
    departureDate?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    event?: EventCreateNestedOneWithoutRoutesInput
    transportGroup?: TransportGroupCreateNestedOneWithoutRoutesInput
    bus?: BusCreateNestedOneWithoutRoutesInput
    origin: DestinationCreateNestedOneWithoutRoutesFromInput
    destination: DestinationCreateNestedOneWithoutRoutesToInput
    segments?: BookingSegmentCreateNestedManyWithoutRouteInput
    tripLines?: RouteTripLineCreateNestedManyWithoutRouteInput
  }

  export type RouteUncheckedCreateInput = {
    id?: number
    eventId?: number
    originId: number
    destinationId: number
    transportGroupId?: number
    capacityTotal?: number
    capacityUsed?: number
    quota?: number
    busId?: number | null
    price?: Decimal | DecimalJsLike | number | string
    duration?: number | null
    departureDate?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    segments?: BookingSegmentUncheckedCreateNestedManyWithoutRouteInput
    tripLines?: RouteTripLineUncheckedCreateNestedManyWithoutRouteInput
  }

  export type RouteUpdateInput = {
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    event?: EventUpdateOneRequiredWithoutRoutesNestedInput
    transportGroup?: TransportGroupUpdateOneRequiredWithoutRoutesNestedInput
    bus?: BusUpdateOneWithoutRoutesNestedInput
    origin?: DestinationUpdateOneRequiredWithoutRoutesFromNestedInput
    destination?: DestinationUpdateOneRequiredWithoutRoutesToNestedInput
    segments?: BookingSegmentUpdateManyWithoutRouteNestedInput
    tripLines?: RouteTripLineUpdateManyWithoutRouteNestedInput
  }

  export type RouteUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    eventId?: IntFieldUpdateOperationsInput | number
    originId?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    transportGroupId?: IntFieldUpdateOperationsInput | number
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    busId?: NullableIntFieldUpdateOperationsInput | number | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    segments?: BookingSegmentUncheckedUpdateManyWithoutRouteNestedInput
    tripLines?: RouteTripLineUncheckedUpdateManyWithoutRouteNestedInput
  }

  export type RouteCreateManyInput = {
    id?: number
    eventId?: number
    originId: number
    destinationId: number
    transportGroupId?: number
    capacityTotal?: number
    capacityUsed?: number
    quota?: number
    busId?: number | null
    price?: Decimal | DecimalJsLike | number | string
    duration?: number | null
    departureDate?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RouteUpdateManyMutationInput = {
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RouteUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    eventId?: IntFieldUpdateOperationsInput | number
    originId?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    transportGroupId?: IntFieldUpdateOperationsInput | number
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    busId?: NullableIntFieldUpdateOperationsInput | number | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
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
    bookingType?: $Enums.BookingType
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
    segments?: BookingSegmentCreateNestedManyWithoutRegistrantInput
    waitingListEntry?: WaitingListCreateNestedOneWithoutRegistrantInput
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
    bookingType?: $Enums.BookingType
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
    segments?: BookingSegmentUncheckedCreateNestedManyWithoutRegistrantInput
    waitingListEntry?: WaitingListUncheckedCreateNestedOneWithoutRegistrantInput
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
    bookingType?: EnumBookingTypeFieldUpdateOperationsInput | $Enums.BookingType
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
    segments?: BookingSegmentUpdateManyWithoutRegistrantNestedInput
    waitingListEntry?: WaitingListUpdateOneWithoutRegistrantNestedInput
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
    bookingType?: EnumBookingTypeFieldUpdateOperationsInput | $Enums.BookingType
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
    segments?: BookingSegmentUncheckedUpdateManyWithoutRegistrantNestedInput
    waitingListEntry?: WaitingListUncheckedUpdateOneWithoutRegistrantNestedInput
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
    bookingType?: $Enums.BookingType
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
    bookingType?: EnumBookingTypeFieldUpdateOperationsInput | $Enums.BookingType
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
    bookingType?: EnumBookingTypeFieldUpdateOperationsInput | $Enums.BookingType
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

  export type BookingSegmentCreateInput = {
    id?: string
    sequence: number
    registrant: RegistrantCreateNestedOneWithoutSegmentsInput
    route: RouteCreateNestedOneWithoutSegmentsInput
  }

  export type BookingSegmentUncheckedCreateInput = {
    id?: string
    registrantId: string
    routeId: number
    sequence: number
  }

  export type BookingSegmentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sequence?: IntFieldUpdateOperationsInput | number
    registrant?: RegistrantUpdateOneRequiredWithoutSegmentsNestedInput
    route?: RouteUpdateOneRequiredWithoutSegmentsNestedInput
  }

  export type BookingSegmentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    registrantId?: StringFieldUpdateOperationsInput | string
    routeId?: IntFieldUpdateOperationsInput | number
    sequence?: IntFieldUpdateOperationsInput | number
  }

  export type BookingSegmentCreateManyInput = {
    id?: string
    registrantId: string
    routeId: number
    sequence: number
  }

  export type BookingSegmentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    sequence?: IntFieldUpdateOperationsInput | number
  }

  export type BookingSegmentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    registrantId?: StringFieldUpdateOperationsInput | string
    routeId?: IntFieldUpdateOperationsInput | number
    sequence?: IntFieldUpdateOperationsInput | number
  }

  export type WaitingListCreateInput = {
    id?: string
    originId: number
    destinationId: number
    eventId: number
    requiredRouteIds?: WaitingListCreaterequiredRouteIdsInput | number[]
    status?: string
    createdAt?: Date | string
    registrant: RegistrantCreateNestedOneWithoutWaitingListEntryInput
  }

  export type WaitingListUncheckedCreateInput = {
    id?: string
    registrantId: string
    originId: number
    destinationId: number
    eventId: number
    requiredRouteIds?: WaitingListCreaterequiredRouteIdsInput | number[]
    status?: string
    createdAt?: Date | string
  }

  export type WaitingListUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    originId?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    eventId?: IntFieldUpdateOperationsInput | number
    requiredRouteIds?: WaitingListUpdaterequiredRouteIdsInput | number[]
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    registrant?: RegistrantUpdateOneRequiredWithoutWaitingListEntryNestedInput
  }

  export type WaitingListUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    registrantId?: StringFieldUpdateOperationsInput | string
    originId?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    eventId?: IntFieldUpdateOperationsInput | number
    requiredRouteIds?: WaitingListUpdaterequiredRouteIdsInput | number[]
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaitingListCreateManyInput = {
    id?: string
    registrantId: string
    originId: number
    destinationId: number
    eventId: number
    requiredRouteIds?: WaitingListCreaterequiredRouteIdsInput | number[]
    status?: string
    createdAt?: Date | string
  }

  export type WaitingListUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    originId?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    eventId?: IntFieldUpdateOperationsInput | number
    requiredRouteIds?: WaitingListUpdaterequiredRouteIdsInput | number[]
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaitingListUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    registrantId?: StringFieldUpdateOperationsInput | string
    originId?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    eventId?: IntFieldUpdateOperationsInput | number
    requiredRouteIds?: WaitingListUpdaterequiredRouteIdsInput | number[]
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TripLineCreateInput = {
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    event: EventCreateNestedOneWithoutTripLinesInput
    stops?: TripLineStopCreateNestedManyWithoutTripLineInput
    routes?: RouteTripLineCreateNestedManyWithoutTripLineInput
  }

  export type TripLineUncheckedCreateInput = {
    id?: number
    name: string
    eventId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    stops?: TripLineStopUncheckedCreateNestedManyWithoutTripLineInput
    routes?: RouteTripLineUncheckedCreateNestedManyWithoutTripLineInput
  }

  export type TripLineUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    event?: EventUpdateOneRequiredWithoutTripLinesNestedInput
    stops?: TripLineStopUpdateManyWithoutTripLineNestedInput
    routes?: RouteTripLineUpdateManyWithoutTripLineNestedInput
  }

  export type TripLineUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    eventId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    stops?: TripLineStopUncheckedUpdateManyWithoutTripLineNestedInput
    routes?: RouteTripLineUncheckedUpdateManyWithoutTripLineNestedInput
  }

  export type TripLineCreateManyInput = {
    id?: number
    name: string
    eventId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TripLineUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TripLineUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    eventId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TripLineStopCreateInput = {
    stopOrder: number
    tripLine: TripLineCreateNestedOneWithoutStopsInput
    destination: DestinationCreateNestedOneWithoutTripLineStopsInput
  }

  export type TripLineStopUncheckedCreateInput = {
    id?: number
    tripLineId: number
    destinationId: number
    stopOrder: number
  }

  export type TripLineStopUpdateInput = {
    stopOrder?: IntFieldUpdateOperationsInput | number
    tripLine?: TripLineUpdateOneRequiredWithoutStopsNestedInput
    destination?: DestinationUpdateOneRequiredWithoutTripLineStopsNestedInput
  }

  export type TripLineStopUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    tripLineId?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    stopOrder?: IntFieldUpdateOperationsInput | number
  }

  export type TripLineStopCreateManyInput = {
    id?: number
    tripLineId: number
    destinationId: number
    stopOrder: number
  }

  export type TripLineStopUpdateManyMutationInput = {
    stopOrder?: IntFieldUpdateOperationsInput | number
  }

  export type TripLineStopUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    tripLineId?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    stopOrder?: IntFieldUpdateOperationsInput | number
  }

  export type RouteTripLineCreateInput = {
    route: RouteCreateNestedOneWithoutTripLinesInput
    tripLine: TripLineCreateNestedOneWithoutRoutesInput
  }

  export type RouteTripLineUncheckedCreateInput = {
    id?: number
    routeId: number
    tripLineId: number
  }

  export type RouteTripLineUpdateInput = {
    route?: RouteUpdateOneRequiredWithoutTripLinesNestedInput
    tripLine?: TripLineUpdateOneRequiredWithoutRoutesNestedInput
  }

  export type RouteTripLineUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    routeId?: IntFieldUpdateOperationsInput | number
    tripLineId?: IntFieldUpdateOperationsInput | number
  }

  export type RouteTripLineCreateManyInput = {
    id?: number
    routeId: number
    tripLineId: number
  }

  export type RouteTripLineUpdateManyMutationInput = {

  }

  export type RouteTripLineUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    routeId?: IntFieldUpdateOperationsInput | number
    tripLineId?: IntFieldUpdateOperationsInput | number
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

  export type RouteListRelationFilter = {
    every?: RouteWhereInput
    some?: RouteWhereInput
    none?: RouteWhereInput
  }

  export type RegistrantListRelationFilter = {
    every?: RegistrantWhereInput
    some?: RegistrantWhereInput
    none?: RegistrantWhereInput
  }

  export type TripLineListRelationFilter = {
    every?: TripLineWhereInput
    some?: TripLineWhereInput
    none?: TripLineWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type DestinationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RouteOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RegistrantOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TripLineOrderByRelationAggregateInput = {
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

  export type EventScalarRelationFilter = {
    is?: EventWhereInput
    isNot?: EventWhereInput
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

  export type TripLineStopListRelationFilter = {
    every?: TripLineStopWhereInput
    some?: TripLineStopWhereInput
    none?: TripLineStopWhereInput
  }

  export type ArmadaOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type BusOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TripLineStopOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DestinationCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    city?: SortOrder
    region?: SortOrder
    code?: SortOrder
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
    city?: SortOrder
    region?: SortOrder
    code?: SortOrder
    quota?: SortOrder
    isOpen?: SortOrder
    eventId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DestinationMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    city?: SortOrder
    region?: SortOrder
    code?: SortOrder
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

  export type ArmadaNullableScalarRelationFilter = {
    is?: ArmadaWhereInput | null
    isNot?: ArmadaWhereInput | null
  }

  export type TransportGroupNullableScalarRelationFilter = {
    is?: TransportGroupWhereInput | null
    isNot?: TransportGroupWhereInput | null
  }

  export type DestinationScalarRelationFilter = {
    is?: DestinationWhereInput
    isNot?: DestinationWhereInput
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
    transportGroupId?: SortOrder
    status?: SortOrder
  }

  export type BusAvgOrderByAggregateInput = {
    id?: SortOrder
    seats?: SortOrder
    destinationId?: SortOrder
    armadaId?: SortOrder
    transportGroupId?: SortOrder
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
    transportGroupId?: SortOrder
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
    transportGroupId?: SortOrder
    status?: SortOrder
  }

  export type BusSumOrderByAggregateInput = {
    id?: SortOrder
    seats?: SortOrder
    destinationId?: SortOrder
    armadaId?: SortOrder
    transportGroupId?: SortOrder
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

  export type TransportGroupCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransportGroupAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type TransportGroupMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransportGroupMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransportGroupSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type TransportGroupScalarRelationFilter = {
    is?: TransportGroupWhereInput
    isNot?: TransportGroupWhereInput
  }

  export type BusNullableScalarRelationFilter = {
    is?: BusWhereInput | null
    isNot?: BusWhereInput | null
  }

  export type BookingSegmentListRelationFilter = {
    every?: BookingSegmentWhereInput
    some?: BookingSegmentWhereInput
    none?: BookingSegmentWhereInput
  }

  export type RouteTripLineListRelationFilter = {
    every?: RouteTripLineWhereInput
    some?: RouteTripLineWhereInput
    none?: RouteTripLineWhereInput
  }

  export type BookingSegmentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RouteTripLineOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RouteEventIdOriginIdDestinationIdTransportGroupIdBusIdCompoundUniqueInput = {
    eventId: number
    originId: number
    destinationId: number
    transportGroupId: number
    busId: number
  }

  export type RouteCountOrderByAggregateInput = {
    id?: SortOrder
    eventId?: SortOrder
    originId?: SortOrder
    destinationId?: SortOrder
    transportGroupId?: SortOrder
    capacityTotal?: SortOrder
    capacityUsed?: SortOrder
    quota?: SortOrder
    busId?: SortOrder
    price?: SortOrder
    duration?: SortOrder
    departureDate?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RouteAvgOrderByAggregateInput = {
    id?: SortOrder
    eventId?: SortOrder
    originId?: SortOrder
    destinationId?: SortOrder
    transportGroupId?: SortOrder
    capacityTotal?: SortOrder
    capacityUsed?: SortOrder
    quota?: SortOrder
    busId?: SortOrder
    price?: SortOrder
    duration?: SortOrder
  }

  export type RouteMaxOrderByAggregateInput = {
    id?: SortOrder
    eventId?: SortOrder
    originId?: SortOrder
    destinationId?: SortOrder
    transportGroupId?: SortOrder
    capacityTotal?: SortOrder
    capacityUsed?: SortOrder
    quota?: SortOrder
    busId?: SortOrder
    price?: SortOrder
    duration?: SortOrder
    departureDate?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RouteMinOrderByAggregateInput = {
    id?: SortOrder
    eventId?: SortOrder
    originId?: SortOrder
    destinationId?: SortOrder
    transportGroupId?: SortOrder
    capacityTotal?: SortOrder
    capacityUsed?: SortOrder
    quota?: SortOrder
    busId?: SortOrder
    price?: SortOrder
    duration?: SortOrder
    departureDate?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RouteSumOrderByAggregateInput = {
    id?: SortOrder
    eventId?: SortOrder
    originId?: SortOrder
    destinationId?: SortOrder
    transportGroupId?: SortOrder
    capacityTotal?: SortOrder
    capacityUsed?: SortOrder
    quota?: SortOrder
    busId?: SortOrder
    price?: SortOrder
    duration?: SortOrder
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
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

  export type EnumBookingTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.BookingType | EnumBookingTypeFieldRefInput<$PrismaModel>
    in?: $Enums.BookingType[] | ListEnumBookingTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.BookingType[] | ListEnumBookingTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumBookingTypeFilter<$PrismaModel> | $Enums.BookingType
  }

  export type WaitingListNullableScalarRelationFilter = {
    is?: WaitingListWhereInput | null
    isNot?: WaitingListWhereInput | null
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
    bookingType?: SortOrder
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
    bookingType?: SortOrder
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
    bookingType?: SortOrder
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

  export type EnumBookingTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.BookingType | EnumBookingTypeFieldRefInput<$PrismaModel>
    in?: $Enums.BookingType[] | ListEnumBookingTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.BookingType[] | ListEnumBookingTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumBookingTypeWithAggregatesFilter<$PrismaModel> | $Enums.BookingType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumBookingTypeFilter<$PrismaModel>
    _max?: NestedEnumBookingTypeFilter<$PrismaModel>
  }

  export type RegistrantScalarRelationFilter = {
    is?: RegistrantWhereInput
    isNot?: RegistrantWhereInput
  }

  export type RouteScalarRelationFilter = {
    is?: RouteWhereInput
    isNot?: RouteWhereInput
  }

  export type BookingSegmentRegistrantIdRouteIdCompoundUniqueInput = {
    registrantId: string
    routeId: number
  }

  export type BookingSegmentCountOrderByAggregateInput = {
    id?: SortOrder
    registrantId?: SortOrder
    routeId?: SortOrder
    sequence?: SortOrder
  }

  export type BookingSegmentAvgOrderByAggregateInput = {
    routeId?: SortOrder
    sequence?: SortOrder
  }

  export type BookingSegmentMaxOrderByAggregateInput = {
    id?: SortOrder
    registrantId?: SortOrder
    routeId?: SortOrder
    sequence?: SortOrder
  }

  export type BookingSegmentMinOrderByAggregateInput = {
    id?: SortOrder
    registrantId?: SortOrder
    routeId?: SortOrder
    sequence?: SortOrder
  }

  export type BookingSegmentSumOrderByAggregateInput = {
    routeId?: SortOrder
    sequence?: SortOrder
  }

  export type IntNullableListFilter<$PrismaModel = never> = {
    equals?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    has?: number | IntFieldRefInput<$PrismaModel> | null
    hasEvery?: number[] | ListIntFieldRefInput<$PrismaModel>
    hasSome?: number[] | ListIntFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type WaitingListCountOrderByAggregateInput = {
    id?: SortOrder
    registrantId?: SortOrder
    originId?: SortOrder
    destinationId?: SortOrder
    eventId?: SortOrder
    requiredRouteIds?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type WaitingListAvgOrderByAggregateInput = {
    originId?: SortOrder
    destinationId?: SortOrder
    eventId?: SortOrder
    requiredRouteIds?: SortOrder
  }

  export type WaitingListMaxOrderByAggregateInput = {
    id?: SortOrder
    registrantId?: SortOrder
    originId?: SortOrder
    destinationId?: SortOrder
    eventId?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type WaitingListMinOrderByAggregateInput = {
    id?: SortOrder
    registrantId?: SortOrder
    originId?: SortOrder
    destinationId?: SortOrder
    eventId?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type WaitingListSumOrderByAggregateInput = {
    originId?: SortOrder
    destinationId?: SortOrder
    eventId?: SortOrder
    requiredRouteIds?: SortOrder
  }

  export type TripLineCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    eventId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TripLineAvgOrderByAggregateInput = {
    id?: SortOrder
    eventId?: SortOrder
  }

  export type TripLineMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    eventId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TripLineMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    eventId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TripLineSumOrderByAggregateInput = {
    id?: SortOrder
    eventId?: SortOrder
  }

  export type TripLineScalarRelationFilter = {
    is?: TripLineWhereInput
    isNot?: TripLineWhereInput
  }

  export type TripLineStopTripLineIdStopOrderCompoundUniqueInput = {
    tripLineId: number
    stopOrder: number
  }

  export type TripLineStopTripLineIdDestinationIdCompoundUniqueInput = {
    tripLineId: number
    destinationId: number
  }

  export type TripLineStopCountOrderByAggregateInput = {
    id?: SortOrder
    tripLineId?: SortOrder
    destinationId?: SortOrder
    stopOrder?: SortOrder
  }

  export type TripLineStopAvgOrderByAggregateInput = {
    id?: SortOrder
    tripLineId?: SortOrder
    destinationId?: SortOrder
    stopOrder?: SortOrder
  }

  export type TripLineStopMaxOrderByAggregateInput = {
    id?: SortOrder
    tripLineId?: SortOrder
    destinationId?: SortOrder
    stopOrder?: SortOrder
  }

  export type TripLineStopMinOrderByAggregateInput = {
    id?: SortOrder
    tripLineId?: SortOrder
    destinationId?: SortOrder
    stopOrder?: SortOrder
  }

  export type TripLineStopSumOrderByAggregateInput = {
    id?: SortOrder
    tripLineId?: SortOrder
    destinationId?: SortOrder
    stopOrder?: SortOrder
  }

  export type RouteTripLineRouteIdTripLineIdCompoundUniqueInput = {
    routeId: number
    tripLineId: number
  }

  export type RouteTripLineCountOrderByAggregateInput = {
    id?: SortOrder
    routeId?: SortOrder
    tripLineId?: SortOrder
  }

  export type RouteTripLineAvgOrderByAggregateInput = {
    id?: SortOrder
    routeId?: SortOrder
    tripLineId?: SortOrder
  }

  export type RouteTripLineMaxOrderByAggregateInput = {
    id?: SortOrder
    routeId?: SortOrder
    tripLineId?: SortOrder
  }

  export type RouteTripLineMinOrderByAggregateInput = {
    id?: SortOrder
    routeId?: SortOrder
    tripLineId?: SortOrder
  }

  export type RouteTripLineSumOrderByAggregateInput = {
    id?: SortOrder
    routeId?: SortOrder
    tripLineId?: SortOrder
  }

  export type DestinationCreateNestedManyWithoutEventInput = {
    create?: XOR<DestinationCreateWithoutEventInput, DestinationUncheckedCreateWithoutEventInput> | DestinationCreateWithoutEventInput[] | DestinationUncheckedCreateWithoutEventInput[]
    connectOrCreate?: DestinationCreateOrConnectWithoutEventInput | DestinationCreateOrConnectWithoutEventInput[]
    createMany?: DestinationCreateManyEventInputEnvelope
    connect?: DestinationWhereUniqueInput | DestinationWhereUniqueInput[]
  }

  export type RouteCreateNestedManyWithoutEventInput = {
    create?: XOR<RouteCreateWithoutEventInput, RouteUncheckedCreateWithoutEventInput> | RouteCreateWithoutEventInput[] | RouteUncheckedCreateWithoutEventInput[]
    connectOrCreate?: RouteCreateOrConnectWithoutEventInput | RouteCreateOrConnectWithoutEventInput[]
    createMany?: RouteCreateManyEventInputEnvelope
    connect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
  }

  export type RegistrantCreateNestedManyWithoutEventInput = {
    create?: XOR<RegistrantCreateWithoutEventInput, RegistrantUncheckedCreateWithoutEventInput> | RegistrantCreateWithoutEventInput[] | RegistrantUncheckedCreateWithoutEventInput[]
    connectOrCreate?: RegistrantCreateOrConnectWithoutEventInput | RegistrantCreateOrConnectWithoutEventInput[]
    createMany?: RegistrantCreateManyEventInputEnvelope
    connect?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
  }

  export type TripLineCreateNestedManyWithoutEventInput = {
    create?: XOR<TripLineCreateWithoutEventInput, TripLineUncheckedCreateWithoutEventInput> | TripLineCreateWithoutEventInput[] | TripLineUncheckedCreateWithoutEventInput[]
    connectOrCreate?: TripLineCreateOrConnectWithoutEventInput | TripLineCreateOrConnectWithoutEventInput[]
    createMany?: TripLineCreateManyEventInputEnvelope
    connect?: TripLineWhereUniqueInput | TripLineWhereUniqueInput[]
  }

  export type DestinationUncheckedCreateNestedManyWithoutEventInput = {
    create?: XOR<DestinationCreateWithoutEventInput, DestinationUncheckedCreateWithoutEventInput> | DestinationCreateWithoutEventInput[] | DestinationUncheckedCreateWithoutEventInput[]
    connectOrCreate?: DestinationCreateOrConnectWithoutEventInput | DestinationCreateOrConnectWithoutEventInput[]
    createMany?: DestinationCreateManyEventInputEnvelope
    connect?: DestinationWhereUniqueInput | DestinationWhereUniqueInput[]
  }

  export type RouteUncheckedCreateNestedManyWithoutEventInput = {
    create?: XOR<RouteCreateWithoutEventInput, RouteUncheckedCreateWithoutEventInput> | RouteCreateWithoutEventInput[] | RouteUncheckedCreateWithoutEventInput[]
    connectOrCreate?: RouteCreateOrConnectWithoutEventInput | RouteCreateOrConnectWithoutEventInput[]
    createMany?: RouteCreateManyEventInputEnvelope
    connect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
  }

  export type RegistrantUncheckedCreateNestedManyWithoutEventInput = {
    create?: XOR<RegistrantCreateWithoutEventInput, RegistrantUncheckedCreateWithoutEventInput> | RegistrantCreateWithoutEventInput[] | RegistrantUncheckedCreateWithoutEventInput[]
    connectOrCreate?: RegistrantCreateOrConnectWithoutEventInput | RegistrantCreateOrConnectWithoutEventInput[]
    createMany?: RegistrantCreateManyEventInputEnvelope
    connect?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
  }

  export type TripLineUncheckedCreateNestedManyWithoutEventInput = {
    create?: XOR<TripLineCreateWithoutEventInput, TripLineUncheckedCreateWithoutEventInput> | TripLineCreateWithoutEventInput[] | TripLineUncheckedCreateWithoutEventInput[]
    connectOrCreate?: TripLineCreateOrConnectWithoutEventInput | TripLineCreateOrConnectWithoutEventInput[]
    createMany?: TripLineCreateManyEventInputEnvelope
    connect?: TripLineWhereUniqueInput | TripLineWhereUniqueInput[]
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

  export type RouteUpdateManyWithoutEventNestedInput = {
    create?: XOR<RouteCreateWithoutEventInput, RouteUncheckedCreateWithoutEventInput> | RouteCreateWithoutEventInput[] | RouteUncheckedCreateWithoutEventInput[]
    connectOrCreate?: RouteCreateOrConnectWithoutEventInput | RouteCreateOrConnectWithoutEventInput[]
    upsert?: RouteUpsertWithWhereUniqueWithoutEventInput | RouteUpsertWithWhereUniqueWithoutEventInput[]
    createMany?: RouteCreateManyEventInputEnvelope
    set?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    disconnect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    delete?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    connect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    update?: RouteUpdateWithWhereUniqueWithoutEventInput | RouteUpdateWithWhereUniqueWithoutEventInput[]
    updateMany?: RouteUpdateManyWithWhereWithoutEventInput | RouteUpdateManyWithWhereWithoutEventInput[]
    deleteMany?: RouteScalarWhereInput | RouteScalarWhereInput[]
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

  export type TripLineUpdateManyWithoutEventNestedInput = {
    create?: XOR<TripLineCreateWithoutEventInput, TripLineUncheckedCreateWithoutEventInput> | TripLineCreateWithoutEventInput[] | TripLineUncheckedCreateWithoutEventInput[]
    connectOrCreate?: TripLineCreateOrConnectWithoutEventInput | TripLineCreateOrConnectWithoutEventInput[]
    upsert?: TripLineUpsertWithWhereUniqueWithoutEventInput | TripLineUpsertWithWhereUniqueWithoutEventInput[]
    createMany?: TripLineCreateManyEventInputEnvelope
    set?: TripLineWhereUniqueInput | TripLineWhereUniqueInput[]
    disconnect?: TripLineWhereUniqueInput | TripLineWhereUniqueInput[]
    delete?: TripLineWhereUniqueInput | TripLineWhereUniqueInput[]
    connect?: TripLineWhereUniqueInput | TripLineWhereUniqueInput[]
    update?: TripLineUpdateWithWhereUniqueWithoutEventInput | TripLineUpdateWithWhereUniqueWithoutEventInput[]
    updateMany?: TripLineUpdateManyWithWhereWithoutEventInput | TripLineUpdateManyWithWhereWithoutEventInput[]
    deleteMany?: TripLineScalarWhereInput | TripLineScalarWhereInput[]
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

  export type RouteUncheckedUpdateManyWithoutEventNestedInput = {
    create?: XOR<RouteCreateWithoutEventInput, RouteUncheckedCreateWithoutEventInput> | RouteCreateWithoutEventInput[] | RouteUncheckedCreateWithoutEventInput[]
    connectOrCreate?: RouteCreateOrConnectWithoutEventInput | RouteCreateOrConnectWithoutEventInput[]
    upsert?: RouteUpsertWithWhereUniqueWithoutEventInput | RouteUpsertWithWhereUniqueWithoutEventInput[]
    createMany?: RouteCreateManyEventInputEnvelope
    set?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    disconnect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    delete?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    connect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    update?: RouteUpdateWithWhereUniqueWithoutEventInput | RouteUpdateWithWhereUniqueWithoutEventInput[]
    updateMany?: RouteUpdateManyWithWhereWithoutEventInput | RouteUpdateManyWithWhereWithoutEventInput[]
    deleteMany?: RouteScalarWhereInput | RouteScalarWhereInput[]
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

  export type TripLineUncheckedUpdateManyWithoutEventNestedInput = {
    create?: XOR<TripLineCreateWithoutEventInput, TripLineUncheckedCreateWithoutEventInput> | TripLineCreateWithoutEventInput[] | TripLineUncheckedCreateWithoutEventInput[]
    connectOrCreate?: TripLineCreateOrConnectWithoutEventInput | TripLineCreateOrConnectWithoutEventInput[]
    upsert?: TripLineUpsertWithWhereUniqueWithoutEventInput | TripLineUpsertWithWhereUniqueWithoutEventInput[]
    createMany?: TripLineCreateManyEventInputEnvelope
    set?: TripLineWhereUniqueInput | TripLineWhereUniqueInput[]
    disconnect?: TripLineWhereUniqueInput | TripLineWhereUniqueInput[]
    delete?: TripLineWhereUniqueInput | TripLineWhereUniqueInput[]
    connect?: TripLineWhereUniqueInput | TripLineWhereUniqueInput[]
    update?: TripLineUpdateWithWhereUniqueWithoutEventInput | TripLineUpdateWithWhereUniqueWithoutEventInput[]
    updateMany?: TripLineUpdateManyWithWhereWithoutEventInput | TripLineUpdateManyWithWhereWithoutEventInput[]
    deleteMany?: TripLineScalarWhereInput | TripLineScalarWhereInput[]
  }

  export type EventCreateNestedOneWithoutDestinationsInput = {
    create?: XOR<EventCreateWithoutDestinationsInput, EventUncheckedCreateWithoutDestinationsInput>
    connectOrCreate?: EventCreateOrConnectWithoutDestinationsInput
    connect?: EventWhereUniqueInput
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

  export type RouteCreateNestedManyWithoutOriginInput = {
    create?: XOR<RouteCreateWithoutOriginInput, RouteUncheckedCreateWithoutOriginInput> | RouteCreateWithoutOriginInput[] | RouteUncheckedCreateWithoutOriginInput[]
    connectOrCreate?: RouteCreateOrConnectWithoutOriginInput | RouteCreateOrConnectWithoutOriginInput[]
    createMany?: RouteCreateManyOriginInputEnvelope
    connect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
  }

  export type RouteCreateNestedManyWithoutDestinationInput = {
    create?: XOR<RouteCreateWithoutDestinationInput, RouteUncheckedCreateWithoutDestinationInput> | RouteCreateWithoutDestinationInput[] | RouteUncheckedCreateWithoutDestinationInput[]
    connectOrCreate?: RouteCreateOrConnectWithoutDestinationInput | RouteCreateOrConnectWithoutDestinationInput[]
    createMany?: RouteCreateManyDestinationInputEnvelope
    connect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
  }

  export type TripLineStopCreateNestedManyWithoutDestinationInput = {
    create?: XOR<TripLineStopCreateWithoutDestinationInput, TripLineStopUncheckedCreateWithoutDestinationInput> | TripLineStopCreateWithoutDestinationInput[] | TripLineStopUncheckedCreateWithoutDestinationInput[]
    connectOrCreate?: TripLineStopCreateOrConnectWithoutDestinationInput | TripLineStopCreateOrConnectWithoutDestinationInput[]
    createMany?: TripLineStopCreateManyDestinationInputEnvelope
    connect?: TripLineStopWhereUniqueInput | TripLineStopWhereUniqueInput[]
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

  export type RouteUncheckedCreateNestedManyWithoutOriginInput = {
    create?: XOR<RouteCreateWithoutOriginInput, RouteUncheckedCreateWithoutOriginInput> | RouteCreateWithoutOriginInput[] | RouteUncheckedCreateWithoutOriginInput[]
    connectOrCreate?: RouteCreateOrConnectWithoutOriginInput | RouteCreateOrConnectWithoutOriginInput[]
    createMany?: RouteCreateManyOriginInputEnvelope
    connect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
  }

  export type RouteUncheckedCreateNestedManyWithoutDestinationInput = {
    create?: XOR<RouteCreateWithoutDestinationInput, RouteUncheckedCreateWithoutDestinationInput> | RouteCreateWithoutDestinationInput[] | RouteUncheckedCreateWithoutDestinationInput[]
    connectOrCreate?: RouteCreateOrConnectWithoutDestinationInput | RouteCreateOrConnectWithoutDestinationInput[]
    createMany?: RouteCreateManyDestinationInputEnvelope
    connect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
  }

  export type TripLineStopUncheckedCreateNestedManyWithoutDestinationInput = {
    create?: XOR<TripLineStopCreateWithoutDestinationInput, TripLineStopUncheckedCreateWithoutDestinationInput> | TripLineStopCreateWithoutDestinationInput[] | TripLineStopUncheckedCreateWithoutDestinationInput[]
    connectOrCreate?: TripLineStopCreateOrConnectWithoutDestinationInput | TripLineStopCreateOrConnectWithoutDestinationInput[]
    createMany?: TripLineStopCreateManyDestinationInputEnvelope
    connect?: TripLineStopWhereUniqueInput | TripLineStopWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EventUpdateOneRequiredWithoutDestinationsNestedInput = {
    create?: XOR<EventCreateWithoutDestinationsInput, EventUncheckedCreateWithoutDestinationsInput>
    connectOrCreate?: EventCreateOrConnectWithoutDestinationsInput
    upsert?: EventUpsertWithoutDestinationsInput
    connect?: EventWhereUniqueInput
    update?: XOR<XOR<EventUpdateToOneWithWhereWithoutDestinationsInput, EventUpdateWithoutDestinationsInput>, EventUncheckedUpdateWithoutDestinationsInput>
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

  export type RouteUpdateManyWithoutOriginNestedInput = {
    create?: XOR<RouteCreateWithoutOriginInput, RouteUncheckedCreateWithoutOriginInput> | RouteCreateWithoutOriginInput[] | RouteUncheckedCreateWithoutOriginInput[]
    connectOrCreate?: RouteCreateOrConnectWithoutOriginInput | RouteCreateOrConnectWithoutOriginInput[]
    upsert?: RouteUpsertWithWhereUniqueWithoutOriginInput | RouteUpsertWithWhereUniqueWithoutOriginInput[]
    createMany?: RouteCreateManyOriginInputEnvelope
    set?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    disconnect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    delete?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    connect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    update?: RouteUpdateWithWhereUniqueWithoutOriginInput | RouteUpdateWithWhereUniqueWithoutOriginInput[]
    updateMany?: RouteUpdateManyWithWhereWithoutOriginInput | RouteUpdateManyWithWhereWithoutOriginInput[]
    deleteMany?: RouteScalarWhereInput | RouteScalarWhereInput[]
  }

  export type RouteUpdateManyWithoutDestinationNestedInput = {
    create?: XOR<RouteCreateWithoutDestinationInput, RouteUncheckedCreateWithoutDestinationInput> | RouteCreateWithoutDestinationInput[] | RouteUncheckedCreateWithoutDestinationInput[]
    connectOrCreate?: RouteCreateOrConnectWithoutDestinationInput | RouteCreateOrConnectWithoutDestinationInput[]
    upsert?: RouteUpsertWithWhereUniqueWithoutDestinationInput | RouteUpsertWithWhereUniqueWithoutDestinationInput[]
    createMany?: RouteCreateManyDestinationInputEnvelope
    set?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    disconnect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    delete?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    connect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    update?: RouteUpdateWithWhereUniqueWithoutDestinationInput | RouteUpdateWithWhereUniqueWithoutDestinationInput[]
    updateMany?: RouteUpdateManyWithWhereWithoutDestinationInput | RouteUpdateManyWithWhereWithoutDestinationInput[]
    deleteMany?: RouteScalarWhereInput | RouteScalarWhereInput[]
  }

  export type TripLineStopUpdateManyWithoutDestinationNestedInput = {
    create?: XOR<TripLineStopCreateWithoutDestinationInput, TripLineStopUncheckedCreateWithoutDestinationInput> | TripLineStopCreateWithoutDestinationInput[] | TripLineStopUncheckedCreateWithoutDestinationInput[]
    connectOrCreate?: TripLineStopCreateOrConnectWithoutDestinationInput | TripLineStopCreateOrConnectWithoutDestinationInput[]
    upsert?: TripLineStopUpsertWithWhereUniqueWithoutDestinationInput | TripLineStopUpsertWithWhereUniqueWithoutDestinationInput[]
    createMany?: TripLineStopCreateManyDestinationInputEnvelope
    set?: TripLineStopWhereUniqueInput | TripLineStopWhereUniqueInput[]
    disconnect?: TripLineStopWhereUniqueInput | TripLineStopWhereUniqueInput[]
    delete?: TripLineStopWhereUniqueInput | TripLineStopWhereUniqueInput[]
    connect?: TripLineStopWhereUniqueInput | TripLineStopWhereUniqueInput[]
    update?: TripLineStopUpdateWithWhereUniqueWithoutDestinationInput | TripLineStopUpdateWithWhereUniqueWithoutDestinationInput[]
    updateMany?: TripLineStopUpdateManyWithWhereWithoutDestinationInput | TripLineStopUpdateManyWithWhereWithoutDestinationInput[]
    deleteMany?: TripLineStopScalarWhereInput | TripLineStopScalarWhereInput[]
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

  export type RouteUncheckedUpdateManyWithoutOriginNestedInput = {
    create?: XOR<RouteCreateWithoutOriginInput, RouteUncheckedCreateWithoutOriginInput> | RouteCreateWithoutOriginInput[] | RouteUncheckedCreateWithoutOriginInput[]
    connectOrCreate?: RouteCreateOrConnectWithoutOriginInput | RouteCreateOrConnectWithoutOriginInput[]
    upsert?: RouteUpsertWithWhereUniqueWithoutOriginInput | RouteUpsertWithWhereUniqueWithoutOriginInput[]
    createMany?: RouteCreateManyOriginInputEnvelope
    set?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    disconnect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    delete?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    connect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    update?: RouteUpdateWithWhereUniqueWithoutOriginInput | RouteUpdateWithWhereUniqueWithoutOriginInput[]
    updateMany?: RouteUpdateManyWithWhereWithoutOriginInput | RouteUpdateManyWithWhereWithoutOriginInput[]
    deleteMany?: RouteScalarWhereInput | RouteScalarWhereInput[]
  }

  export type RouteUncheckedUpdateManyWithoutDestinationNestedInput = {
    create?: XOR<RouteCreateWithoutDestinationInput, RouteUncheckedCreateWithoutDestinationInput> | RouteCreateWithoutDestinationInput[] | RouteUncheckedCreateWithoutDestinationInput[]
    connectOrCreate?: RouteCreateOrConnectWithoutDestinationInput | RouteCreateOrConnectWithoutDestinationInput[]
    upsert?: RouteUpsertWithWhereUniqueWithoutDestinationInput | RouteUpsertWithWhereUniqueWithoutDestinationInput[]
    createMany?: RouteCreateManyDestinationInputEnvelope
    set?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    disconnect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    delete?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    connect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    update?: RouteUpdateWithWhereUniqueWithoutDestinationInput | RouteUpdateWithWhereUniqueWithoutDestinationInput[]
    updateMany?: RouteUpdateManyWithWhereWithoutDestinationInput | RouteUpdateManyWithWhereWithoutDestinationInput[]
    deleteMany?: RouteScalarWhereInput | RouteScalarWhereInput[]
  }

  export type TripLineStopUncheckedUpdateManyWithoutDestinationNestedInput = {
    create?: XOR<TripLineStopCreateWithoutDestinationInput, TripLineStopUncheckedCreateWithoutDestinationInput> | TripLineStopCreateWithoutDestinationInput[] | TripLineStopUncheckedCreateWithoutDestinationInput[]
    connectOrCreate?: TripLineStopCreateOrConnectWithoutDestinationInput | TripLineStopCreateOrConnectWithoutDestinationInput[]
    upsert?: TripLineStopUpsertWithWhereUniqueWithoutDestinationInput | TripLineStopUpsertWithWhereUniqueWithoutDestinationInput[]
    createMany?: TripLineStopCreateManyDestinationInputEnvelope
    set?: TripLineStopWhereUniqueInput | TripLineStopWhereUniqueInput[]
    disconnect?: TripLineStopWhereUniqueInput | TripLineStopWhereUniqueInput[]
    delete?: TripLineStopWhereUniqueInput | TripLineStopWhereUniqueInput[]
    connect?: TripLineStopWhereUniqueInput | TripLineStopWhereUniqueInput[]
    update?: TripLineStopUpdateWithWhereUniqueWithoutDestinationInput | TripLineStopUpdateWithWhereUniqueWithoutDestinationInput[]
    updateMany?: TripLineStopUpdateManyWithWhereWithoutDestinationInput | TripLineStopUpdateManyWithWhereWithoutDestinationInput[]
    deleteMany?: TripLineStopScalarWhereInput | TripLineStopScalarWhereInput[]
  }

  export type ArmadaCreateNestedOneWithoutBusInput = {
    create?: XOR<ArmadaCreateWithoutBusInput, ArmadaUncheckedCreateWithoutBusInput>
    connectOrCreate?: ArmadaCreateOrConnectWithoutBusInput
    connect?: ArmadaWhereUniqueInput
  }

  export type TransportGroupCreateNestedOneWithoutBusesInput = {
    create?: XOR<TransportGroupCreateWithoutBusesInput, TransportGroupUncheckedCreateWithoutBusesInput>
    connectOrCreate?: TransportGroupCreateOrConnectWithoutBusesInput
    connect?: TransportGroupWhereUniqueInput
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

  export type RouteCreateNestedManyWithoutBusInput = {
    create?: XOR<RouteCreateWithoutBusInput, RouteUncheckedCreateWithoutBusInput> | RouteCreateWithoutBusInput[] | RouteUncheckedCreateWithoutBusInput[]
    connectOrCreate?: RouteCreateOrConnectWithoutBusInput | RouteCreateOrConnectWithoutBusInput[]
    createMany?: RouteCreateManyBusInputEnvelope
    connect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
  }

  export type RegistrantUncheckedCreateNestedManyWithoutBusInput = {
    create?: XOR<RegistrantCreateWithoutBusInput, RegistrantUncheckedCreateWithoutBusInput> | RegistrantCreateWithoutBusInput[] | RegistrantUncheckedCreateWithoutBusInput[]
    connectOrCreate?: RegistrantCreateOrConnectWithoutBusInput | RegistrantCreateOrConnectWithoutBusInput[]
    createMany?: RegistrantCreateManyBusInputEnvelope
    connect?: RegistrantWhereUniqueInput | RegistrantWhereUniqueInput[]
  }

  export type RouteUncheckedCreateNestedManyWithoutBusInput = {
    create?: XOR<RouteCreateWithoutBusInput, RouteUncheckedCreateWithoutBusInput> | RouteCreateWithoutBusInput[] | RouteUncheckedCreateWithoutBusInput[]
    connectOrCreate?: RouteCreateOrConnectWithoutBusInput | RouteCreateOrConnectWithoutBusInput[]
    createMany?: RouteCreateManyBusInputEnvelope
    connect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
  }

  export type ArmadaUpdateOneWithoutBusNestedInput = {
    create?: XOR<ArmadaCreateWithoutBusInput, ArmadaUncheckedCreateWithoutBusInput>
    connectOrCreate?: ArmadaCreateOrConnectWithoutBusInput
    upsert?: ArmadaUpsertWithoutBusInput
    disconnect?: ArmadaWhereInput | boolean
    delete?: ArmadaWhereInput | boolean
    connect?: ArmadaWhereUniqueInput
    update?: XOR<XOR<ArmadaUpdateToOneWithWhereWithoutBusInput, ArmadaUpdateWithoutBusInput>, ArmadaUncheckedUpdateWithoutBusInput>
  }

  export type TransportGroupUpdateOneWithoutBusesNestedInput = {
    create?: XOR<TransportGroupCreateWithoutBusesInput, TransportGroupUncheckedCreateWithoutBusesInput>
    connectOrCreate?: TransportGroupCreateOrConnectWithoutBusesInput
    upsert?: TransportGroupUpsertWithoutBusesInput
    disconnect?: TransportGroupWhereInput | boolean
    delete?: TransportGroupWhereInput | boolean
    connect?: TransportGroupWhereUniqueInput
    update?: XOR<XOR<TransportGroupUpdateToOneWithWhereWithoutBusesInput, TransportGroupUpdateWithoutBusesInput>, TransportGroupUncheckedUpdateWithoutBusesInput>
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

  export type RouteUpdateManyWithoutBusNestedInput = {
    create?: XOR<RouteCreateWithoutBusInput, RouteUncheckedCreateWithoutBusInput> | RouteCreateWithoutBusInput[] | RouteUncheckedCreateWithoutBusInput[]
    connectOrCreate?: RouteCreateOrConnectWithoutBusInput | RouteCreateOrConnectWithoutBusInput[]
    upsert?: RouteUpsertWithWhereUniqueWithoutBusInput | RouteUpsertWithWhereUniqueWithoutBusInput[]
    createMany?: RouteCreateManyBusInputEnvelope
    set?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    disconnect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    delete?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    connect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    update?: RouteUpdateWithWhereUniqueWithoutBusInput | RouteUpdateWithWhereUniqueWithoutBusInput[]
    updateMany?: RouteUpdateManyWithWhereWithoutBusInput | RouteUpdateManyWithWhereWithoutBusInput[]
    deleteMany?: RouteScalarWhereInput | RouteScalarWhereInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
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

  export type RouteUncheckedUpdateManyWithoutBusNestedInput = {
    create?: XOR<RouteCreateWithoutBusInput, RouteUncheckedCreateWithoutBusInput> | RouteCreateWithoutBusInput[] | RouteUncheckedCreateWithoutBusInput[]
    connectOrCreate?: RouteCreateOrConnectWithoutBusInput | RouteCreateOrConnectWithoutBusInput[]
    upsert?: RouteUpsertWithWhereUniqueWithoutBusInput | RouteUpsertWithWhereUniqueWithoutBusInput[]
    createMany?: RouteCreateManyBusInputEnvelope
    set?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    disconnect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    delete?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    connect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    update?: RouteUpdateWithWhereUniqueWithoutBusInput | RouteUpdateWithWhereUniqueWithoutBusInput[]
    updateMany?: RouteUpdateManyWithWhereWithoutBusInput | RouteUpdateManyWithWhereWithoutBusInput[]
    deleteMany?: RouteScalarWhereInput | RouteScalarWhereInput[]
  }

  export type DestinationCreateNestedOneWithoutArmadaInput = {
    create?: XOR<DestinationCreateWithoutArmadaInput, DestinationUncheckedCreateWithoutArmadaInput>
    connectOrCreate?: DestinationCreateOrConnectWithoutArmadaInput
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

  export type DestinationUpdateOneRequiredWithoutArmadaNestedInput = {
    create?: XOR<DestinationCreateWithoutArmadaInput, DestinationUncheckedCreateWithoutArmadaInput>
    connectOrCreate?: DestinationCreateOrConnectWithoutArmadaInput
    upsert?: DestinationUpsertWithoutArmadaInput
    connect?: DestinationWhereUniqueInput
    update?: XOR<XOR<DestinationUpdateToOneWithWhereWithoutArmadaInput, DestinationUpdateWithoutArmadaInput>, DestinationUncheckedUpdateWithoutArmadaInput>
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

  export type RouteCreateNestedManyWithoutTransportGroupInput = {
    create?: XOR<RouteCreateWithoutTransportGroupInput, RouteUncheckedCreateWithoutTransportGroupInput> | RouteCreateWithoutTransportGroupInput[] | RouteUncheckedCreateWithoutTransportGroupInput[]
    connectOrCreate?: RouteCreateOrConnectWithoutTransportGroupInput | RouteCreateOrConnectWithoutTransportGroupInput[]
    createMany?: RouteCreateManyTransportGroupInputEnvelope
    connect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
  }

  export type BusCreateNestedManyWithoutTransportGroupInput = {
    create?: XOR<BusCreateWithoutTransportGroupInput, BusUncheckedCreateWithoutTransportGroupInput> | BusCreateWithoutTransportGroupInput[] | BusUncheckedCreateWithoutTransportGroupInput[]
    connectOrCreate?: BusCreateOrConnectWithoutTransportGroupInput | BusCreateOrConnectWithoutTransportGroupInput[]
    createMany?: BusCreateManyTransportGroupInputEnvelope
    connect?: BusWhereUniqueInput | BusWhereUniqueInput[]
  }

  export type RouteUncheckedCreateNestedManyWithoutTransportGroupInput = {
    create?: XOR<RouteCreateWithoutTransportGroupInput, RouteUncheckedCreateWithoutTransportGroupInput> | RouteCreateWithoutTransportGroupInput[] | RouteUncheckedCreateWithoutTransportGroupInput[]
    connectOrCreate?: RouteCreateOrConnectWithoutTransportGroupInput | RouteCreateOrConnectWithoutTransportGroupInput[]
    createMany?: RouteCreateManyTransportGroupInputEnvelope
    connect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
  }

  export type BusUncheckedCreateNestedManyWithoutTransportGroupInput = {
    create?: XOR<BusCreateWithoutTransportGroupInput, BusUncheckedCreateWithoutTransportGroupInput> | BusCreateWithoutTransportGroupInput[] | BusUncheckedCreateWithoutTransportGroupInput[]
    connectOrCreate?: BusCreateOrConnectWithoutTransportGroupInput | BusCreateOrConnectWithoutTransportGroupInput[]
    createMany?: BusCreateManyTransportGroupInputEnvelope
    connect?: BusWhereUniqueInput | BusWhereUniqueInput[]
  }

  export type RouteUpdateManyWithoutTransportGroupNestedInput = {
    create?: XOR<RouteCreateWithoutTransportGroupInput, RouteUncheckedCreateWithoutTransportGroupInput> | RouteCreateWithoutTransportGroupInput[] | RouteUncheckedCreateWithoutTransportGroupInput[]
    connectOrCreate?: RouteCreateOrConnectWithoutTransportGroupInput | RouteCreateOrConnectWithoutTransportGroupInput[]
    upsert?: RouteUpsertWithWhereUniqueWithoutTransportGroupInput | RouteUpsertWithWhereUniqueWithoutTransportGroupInput[]
    createMany?: RouteCreateManyTransportGroupInputEnvelope
    set?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    disconnect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    delete?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    connect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    update?: RouteUpdateWithWhereUniqueWithoutTransportGroupInput | RouteUpdateWithWhereUniqueWithoutTransportGroupInput[]
    updateMany?: RouteUpdateManyWithWhereWithoutTransportGroupInput | RouteUpdateManyWithWhereWithoutTransportGroupInput[]
    deleteMany?: RouteScalarWhereInput | RouteScalarWhereInput[]
  }

  export type BusUpdateManyWithoutTransportGroupNestedInput = {
    create?: XOR<BusCreateWithoutTransportGroupInput, BusUncheckedCreateWithoutTransportGroupInput> | BusCreateWithoutTransportGroupInput[] | BusUncheckedCreateWithoutTransportGroupInput[]
    connectOrCreate?: BusCreateOrConnectWithoutTransportGroupInput | BusCreateOrConnectWithoutTransportGroupInput[]
    upsert?: BusUpsertWithWhereUniqueWithoutTransportGroupInput | BusUpsertWithWhereUniqueWithoutTransportGroupInput[]
    createMany?: BusCreateManyTransportGroupInputEnvelope
    set?: BusWhereUniqueInput | BusWhereUniqueInput[]
    disconnect?: BusWhereUniqueInput | BusWhereUniqueInput[]
    delete?: BusWhereUniqueInput | BusWhereUniqueInput[]
    connect?: BusWhereUniqueInput | BusWhereUniqueInput[]
    update?: BusUpdateWithWhereUniqueWithoutTransportGroupInput | BusUpdateWithWhereUniqueWithoutTransportGroupInput[]
    updateMany?: BusUpdateManyWithWhereWithoutTransportGroupInput | BusUpdateManyWithWhereWithoutTransportGroupInput[]
    deleteMany?: BusScalarWhereInput | BusScalarWhereInput[]
  }

  export type RouteUncheckedUpdateManyWithoutTransportGroupNestedInput = {
    create?: XOR<RouteCreateWithoutTransportGroupInput, RouteUncheckedCreateWithoutTransportGroupInput> | RouteCreateWithoutTransportGroupInput[] | RouteUncheckedCreateWithoutTransportGroupInput[]
    connectOrCreate?: RouteCreateOrConnectWithoutTransportGroupInput | RouteCreateOrConnectWithoutTransportGroupInput[]
    upsert?: RouteUpsertWithWhereUniqueWithoutTransportGroupInput | RouteUpsertWithWhereUniqueWithoutTransportGroupInput[]
    createMany?: RouteCreateManyTransportGroupInputEnvelope
    set?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    disconnect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    delete?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    connect?: RouteWhereUniqueInput | RouteWhereUniqueInput[]
    update?: RouteUpdateWithWhereUniqueWithoutTransportGroupInput | RouteUpdateWithWhereUniqueWithoutTransportGroupInput[]
    updateMany?: RouteUpdateManyWithWhereWithoutTransportGroupInput | RouteUpdateManyWithWhereWithoutTransportGroupInput[]
    deleteMany?: RouteScalarWhereInput | RouteScalarWhereInput[]
  }

  export type BusUncheckedUpdateManyWithoutTransportGroupNestedInput = {
    create?: XOR<BusCreateWithoutTransportGroupInput, BusUncheckedCreateWithoutTransportGroupInput> | BusCreateWithoutTransportGroupInput[] | BusUncheckedCreateWithoutTransportGroupInput[]
    connectOrCreate?: BusCreateOrConnectWithoutTransportGroupInput | BusCreateOrConnectWithoutTransportGroupInput[]
    upsert?: BusUpsertWithWhereUniqueWithoutTransportGroupInput | BusUpsertWithWhereUniqueWithoutTransportGroupInput[]
    createMany?: BusCreateManyTransportGroupInputEnvelope
    set?: BusWhereUniqueInput | BusWhereUniqueInput[]
    disconnect?: BusWhereUniqueInput | BusWhereUniqueInput[]
    delete?: BusWhereUniqueInput | BusWhereUniqueInput[]
    connect?: BusWhereUniqueInput | BusWhereUniqueInput[]
    update?: BusUpdateWithWhereUniqueWithoutTransportGroupInput | BusUpdateWithWhereUniqueWithoutTransportGroupInput[]
    updateMany?: BusUpdateManyWithWhereWithoutTransportGroupInput | BusUpdateManyWithWhereWithoutTransportGroupInput[]
    deleteMany?: BusScalarWhereInput | BusScalarWhereInput[]
  }

  export type EventCreateNestedOneWithoutRoutesInput = {
    create?: XOR<EventCreateWithoutRoutesInput, EventUncheckedCreateWithoutRoutesInput>
    connectOrCreate?: EventCreateOrConnectWithoutRoutesInput
    connect?: EventWhereUniqueInput
  }

  export type TransportGroupCreateNestedOneWithoutRoutesInput = {
    create?: XOR<TransportGroupCreateWithoutRoutesInput, TransportGroupUncheckedCreateWithoutRoutesInput>
    connectOrCreate?: TransportGroupCreateOrConnectWithoutRoutesInput
    connect?: TransportGroupWhereUniqueInput
  }

  export type BusCreateNestedOneWithoutRoutesInput = {
    create?: XOR<BusCreateWithoutRoutesInput, BusUncheckedCreateWithoutRoutesInput>
    connectOrCreate?: BusCreateOrConnectWithoutRoutesInput
    connect?: BusWhereUniqueInput
  }

  export type DestinationCreateNestedOneWithoutRoutesFromInput = {
    create?: XOR<DestinationCreateWithoutRoutesFromInput, DestinationUncheckedCreateWithoutRoutesFromInput>
    connectOrCreate?: DestinationCreateOrConnectWithoutRoutesFromInput
    connect?: DestinationWhereUniqueInput
  }

  export type DestinationCreateNestedOneWithoutRoutesToInput = {
    create?: XOR<DestinationCreateWithoutRoutesToInput, DestinationUncheckedCreateWithoutRoutesToInput>
    connectOrCreate?: DestinationCreateOrConnectWithoutRoutesToInput
    connect?: DestinationWhereUniqueInput
  }

  export type BookingSegmentCreateNestedManyWithoutRouteInput = {
    create?: XOR<BookingSegmentCreateWithoutRouteInput, BookingSegmentUncheckedCreateWithoutRouteInput> | BookingSegmentCreateWithoutRouteInput[] | BookingSegmentUncheckedCreateWithoutRouteInput[]
    connectOrCreate?: BookingSegmentCreateOrConnectWithoutRouteInput | BookingSegmentCreateOrConnectWithoutRouteInput[]
    createMany?: BookingSegmentCreateManyRouteInputEnvelope
    connect?: BookingSegmentWhereUniqueInput | BookingSegmentWhereUniqueInput[]
  }

  export type RouteTripLineCreateNestedManyWithoutRouteInput = {
    create?: XOR<RouteTripLineCreateWithoutRouteInput, RouteTripLineUncheckedCreateWithoutRouteInput> | RouteTripLineCreateWithoutRouteInput[] | RouteTripLineUncheckedCreateWithoutRouteInput[]
    connectOrCreate?: RouteTripLineCreateOrConnectWithoutRouteInput | RouteTripLineCreateOrConnectWithoutRouteInput[]
    createMany?: RouteTripLineCreateManyRouteInputEnvelope
    connect?: RouteTripLineWhereUniqueInput | RouteTripLineWhereUniqueInput[]
  }

  export type BookingSegmentUncheckedCreateNestedManyWithoutRouteInput = {
    create?: XOR<BookingSegmentCreateWithoutRouteInput, BookingSegmentUncheckedCreateWithoutRouteInput> | BookingSegmentCreateWithoutRouteInput[] | BookingSegmentUncheckedCreateWithoutRouteInput[]
    connectOrCreate?: BookingSegmentCreateOrConnectWithoutRouteInput | BookingSegmentCreateOrConnectWithoutRouteInput[]
    createMany?: BookingSegmentCreateManyRouteInputEnvelope
    connect?: BookingSegmentWhereUniqueInput | BookingSegmentWhereUniqueInput[]
  }

  export type RouteTripLineUncheckedCreateNestedManyWithoutRouteInput = {
    create?: XOR<RouteTripLineCreateWithoutRouteInput, RouteTripLineUncheckedCreateWithoutRouteInput> | RouteTripLineCreateWithoutRouteInput[] | RouteTripLineUncheckedCreateWithoutRouteInput[]
    connectOrCreate?: RouteTripLineCreateOrConnectWithoutRouteInput | RouteTripLineCreateOrConnectWithoutRouteInput[]
    createMany?: RouteTripLineCreateManyRouteInputEnvelope
    connect?: RouteTripLineWhereUniqueInput | RouteTripLineWhereUniqueInput[]
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type EventUpdateOneRequiredWithoutRoutesNestedInput = {
    create?: XOR<EventCreateWithoutRoutesInput, EventUncheckedCreateWithoutRoutesInput>
    connectOrCreate?: EventCreateOrConnectWithoutRoutesInput
    upsert?: EventUpsertWithoutRoutesInput
    connect?: EventWhereUniqueInput
    update?: XOR<XOR<EventUpdateToOneWithWhereWithoutRoutesInput, EventUpdateWithoutRoutesInput>, EventUncheckedUpdateWithoutRoutesInput>
  }

  export type TransportGroupUpdateOneRequiredWithoutRoutesNestedInput = {
    create?: XOR<TransportGroupCreateWithoutRoutesInput, TransportGroupUncheckedCreateWithoutRoutesInput>
    connectOrCreate?: TransportGroupCreateOrConnectWithoutRoutesInput
    upsert?: TransportGroupUpsertWithoutRoutesInput
    connect?: TransportGroupWhereUniqueInput
    update?: XOR<XOR<TransportGroupUpdateToOneWithWhereWithoutRoutesInput, TransportGroupUpdateWithoutRoutesInput>, TransportGroupUncheckedUpdateWithoutRoutesInput>
  }

  export type BusUpdateOneWithoutRoutesNestedInput = {
    create?: XOR<BusCreateWithoutRoutesInput, BusUncheckedCreateWithoutRoutesInput>
    connectOrCreate?: BusCreateOrConnectWithoutRoutesInput
    upsert?: BusUpsertWithoutRoutesInput
    disconnect?: BusWhereInput | boolean
    delete?: BusWhereInput | boolean
    connect?: BusWhereUniqueInput
    update?: XOR<XOR<BusUpdateToOneWithWhereWithoutRoutesInput, BusUpdateWithoutRoutesInput>, BusUncheckedUpdateWithoutRoutesInput>
  }

  export type DestinationUpdateOneRequiredWithoutRoutesFromNestedInput = {
    create?: XOR<DestinationCreateWithoutRoutesFromInput, DestinationUncheckedCreateWithoutRoutesFromInput>
    connectOrCreate?: DestinationCreateOrConnectWithoutRoutesFromInput
    upsert?: DestinationUpsertWithoutRoutesFromInput
    connect?: DestinationWhereUniqueInput
    update?: XOR<XOR<DestinationUpdateToOneWithWhereWithoutRoutesFromInput, DestinationUpdateWithoutRoutesFromInput>, DestinationUncheckedUpdateWithoutRoutesFromInput>
  }

  export type DestinationUpdateOneRequiredWithoutRoutesToNestedInput = {
    create?: XOR<DestinationCreateWithoutRoutesToInput, DestinationUncheckedCreateWithoutRoutesToInput>
    connectOrCreate?: DestinationCreateOrConnectWithoutRoutesToInput
    upsert?: DestinationUpsertWithoutRoutesToInput
    connect?: DestinationWhereUniqueInput
    update?: XOR<XOR<DestinationUpdateToOneWithWhereWithoutRoutesToInput, DestinationUpdateWithoutRoutesToInput>, DestinationUncheckedUpdateWithoutRoutesToInput>
  }

  export type BookingSegmentUpdateManyWithoutRouteNestedInput = {
    create?: XOR<BookingSegmentCreateWithoutRouteInput, BookingSegmentUncheckedCreateWithoutRouteInput> | BookingSegmentCreateWithoutRouteInput[] | BookingSegmentUncheckedCreateWithoutRouteInput[]
    connectOrCreate?: BookingSegmentCreateOrConnectWithoutRouteInput | BookingSegmentCreateOrConnectWithoutRouteInput[]
    upsert?: BookingSegmentUpsertWithWhereUniqueWithoutRouteInput | BookingSegmentUpsertWithWhereUniqueWithoutRouteInput[]
    createMany?: BookingSegmentCreateManyRouteInputEnvelope
    set?: BookingSegmentWhereUniqueInput | BookingSegmentWhereUniqueInput[]
    disconnect?: BookingSegmentWhereUniqueInput | BookingSegmentWhereUniqueInput[]
    delete?: BookingSegmentWhereUniqueInput | BookingSegmentWhereUniqueInput[]
    connect?: BookingSegmentWhereUniqueInput | BookingSegmentWhereUniqueInput[]
    update?: BookingSegmentUpdateWithWhereUniqueWithoutRouteInput | BookingSegmentUpdateWithWhereUniqueWithoutRouteInput[]
    updateMany?: BookingSegmentUpdateManyWithWhereWithoutRouteInput | BookingSegmentUpdateManyWithWhereWithoutRouteInput[]
    deleteMany?: BookingSegmentScalarWhereInput | BookingSegmentScalarWhereInput[]
  }

  export type RouteTripLineUpdateManyWithoutRouteNestedInput = {
    create?: XOR<RouteTripLineCreateWithoutRouteInput, RouteTripLineUncheckedCreateWithoutRouteInput> | RouteTripLineCreateWithoutRouteInput[] | RouteTripLineUncheckedCreateWithoutRouteInput[]
    connectOrCreate?: RouteTripLineCreateOrConnectWithoutRouteInput | RouteTripLineCreateOrConnectWithoutRouteInput[]
    upsert?: RouteTripLineUpsertWithWhereUniqueWithoutRouteInput | RouteTripLineUpsertWithWhereUniqueWithoutRouteInput[]
    createMany?: RouteTripLineCreateManyRouteInputEnvelope
    set?: RouteTripLineWhereUniqueInput | RouteTripLineWhereUniqueInput[]
    disconnect?: RouteTripLineWhereUniqueInput | RouteTripLineWhereUniqueInput[]
    delete?: RouteTripLineWhereUniqueInput | RouteTripLineWhereUniqueInput[]
    connect?: RouteTripLineWhereUniqueInput | RouteTripLineWhereUniqueInput[]
    update?: RouteTripLineUpdateWithWhereUniqueWithoutRouteInput | RouteTripLineUpdateWithWhereUniqueWithoutRouteInput[]
    updateMany?: RouteTripLineUpdateManyWithWhereWithoutRouteInput | RouteTripLineUpdateManyWithWhereWithoutRouteInput[]
    deleteMany?: RouteTripLineScalarWhereInput | RouteTripLineScalarWhereInput[]
  }

  export type BookingSegmentUncheckedUpdateManyWithoutRouteNestedInput = {
    create?: XOR<BookingSegmentCreateWithoutRouteInput, BookingSegmentUncheckedCreateWithoutRouteInput> | BookingSegmentCreateWithoutRouteInput[] | BookingSegmentUncheckedCreateWithoutRouteInput[]
    connectOrCreate?: BookingSegmentCreateOrConnectWithoutRouteInput | BookingSegmentCreateOrConnectWithoutRouteInput[]
    upsert?: BookingSegmentUpsertWithWhereUniqueWithoutRouteInput | BookingSegmentUpsertWithWhereUniqueWithoutRouteInput[]
    createMany?: BookingSegmentCreateManyRouteInputEnvelope
    set?: BookingSegmentWhereUniqueInput | BookingSegmentWhereUniqueInput[]
    disconnect?: BookingSegmentWhereUniqueInput | BookingSegmentWhereUniqueInput[]
    delete?: BookingSegmentWhereUniqueInput | BookingSegmentWhereUniqueInput[]
    connect?: BookingSegmentWhereUniqueInput | BookingSegmentWhereUniqueInput[]
    update?: BookingSegmentUpdateWithWhereUniqueWithoutRouteInput | BookingSegmentUpdateWithWhereUniqueWithoutRouteInput[]
    updateMany?: BookingSegmentUpdateManyWithWhereWithoutRouteInput | BookingSegmentUpdateManyWithWhereWithoutRouteInput[]
    deleteMany?: BookingSegmentScalarWhereInput | BookingSegmentScalarWhereInput[]
  }

  export type RouteTripLineUncheckedUpdateManyWithoutRouteNestedInput = {
    create?: XOR<RouteTripLineCreateWithoutRouteInput, RouteTripLineUncheckedCreateWithoutRouteInput> | RouteTripLineCreateWithoutRouteInput[] | RouteTripLineUncheckedCreateWithoutRouteInput[]
    connectOrCreate?: RouteTripLineCreateOrConnectWithoutRouteInput | RouteTripLineCreateOrConnectWithoutRouteInput[]
    upsert?: RouteTripLineUpsertWithWhereUniqueWithoutRouteInput | RouteTripLineUpsertWithWhereUniqueWithoutRouteInput[]
    createMany?: RouteTripLineCreateManyRouteInputEnvelope
    set?: RouteTripLineWhereUniqueInput | RouteTripLineWhereUniqueInput[]
    disconnect?: RouteTripLineWhereUniqueInput | RouteTripLineWhereUniqueInput[]
    delete?: RouteTripLineWhereUniqueInput | RouteTripLineWhereUniqueInput[]
    connect?: RouteTripLineWhereUniqueInput | RouteTripLineWhereUniqueInput[]
    update?: RouteTripLineUpdateWithWhereUniqueWithoutRouteInput | RouteTripLineUpdateWithWhereUniqueWithoutRouteInput[]
    updateMany?: RouteTripLineUpdateManyWithWhereWithoutRouteInput | RouteTripLineUpdateManyWithWhereWithoutRouteInput[]
    deleteMany?: RouteTripLineScalarWhereInput | RouteTripLineScalarWhereInput[]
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

  export type BookingSegmentCreateNestedManyWithoutRegistrantInput = {
    create?: XOR<BookingSegmentCreateWithoutRegistrantInput, BookingSegmentUncheckedCreateWithoutRegistrantInput> | BookingSegmentCreateWithoutRegistrantInput[] | BookingSegmentUncheckedCreateWithoutRegistrantInput[]
    connectOrCreate?: BookingSegmentCreateOrConnectWithoutRegistrantInput | BookingSegmentCreateOrConnectWithoutRegistrantInput[]
    createMany?: BookingSegmentCreateManyRegistrantInputEnvelope
    connect?: BookingSegmentWhereUniqueInput | BookingSegmentWhereUniqueInput[]
  }

  export type WaitingListCreateNestedOneWithoutRegistrantInput = {
    create?: XOR<WaitingListCreateWithoutRegistrantInput, WaitingListUncheckedCreateWithoutRegistrantInput>
    connectOrCreate?: WaitingListCreateOrConnectWithoutRegistrantInput
    connect?: WaitingListWhereUniqueInput
  }

  export type BookingSegmentUncheckedCreateNestedManyWithoutRegistrantInput = {
    create?: XOR<BookingSegmentCreateWithoutRegistrantInput, BookingSegmentUncheckedCreateWithoutRegistrantInput> | BookingSegmentCreateWithoutRegistrantInput[] | BookingSegmentUncheckedCreateWithoutRegistrantInput[]
    connectOrCreate?: BookingSegmentCreateOrConnectWithoutRegistrantInput | BookingSegmentCreateOrConnectWithoutRegistrantInput[]
    createMany?: BookingSegmentCreateManyRegistrantInputEnvelope
    connect?: BookingSegmentWhereUniqueInput | BookingSegmentWhereUniqueInput[]
  }

  export type WaitingListUncheckedCreateNestedOneWithoutRegistrantInput = {
    create?: XOR<WaitingListCreateWithoutRegistrantInput, WaitingListUncheckedCreateWithoutRegistrantInput>
    connectOrCreate?: WaitingListCreateOrConnectWithoutRegistrantInput
    connect?: WaitingListWhereUniqueInput
  }

  export type EnumBookingTypeFieldUpdateOperationsInput = {
    set?: $Enums.BookingType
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

  export type BookingSegmentUpdateManyWithoutRegistrantNestedInput = {
    create?: XOR<BookingSegmentCreateWithoutRegistrantInput, BookingSegmentUncheckedCreateWithoutRegistrantInput> | BookingSegmentCreateWithoutRegistrantInput[] | BookingSegmentUncheckedCreateWithoutRegistrantInput[]
    connectOrCreate?: BookingSegmentCreateOrConnectWithoutRegistrantInput | BookingSegmentCreateOrConnectWithoutRegistrantInput[]
    upsert?: BookingSegmentUpsertWithWhereUniqueWithoutRegistrantInput | BookingSegmentUpsertWithWhereUniqueWithoutRegistrantInput[]
    createMany?: BookingSegmentCreateManyRegistrantInputEnvelope
    set?: BookingSegmentWhereUniqueInput | BookingSegmentWhereUniqueInput[]
    disconnect?: BookingSegmentWhereUniqueInput | BookingSegmentWhereUniqueInput[]
    delete?: BookingSegmentWhereUniqueInput | BookingSegmentWhereUniqueInput[]
    connect?: BookingSegmentWhereUniqueInput | BookingSegmentWhereUniqueInput[]
    update?: BookingSegmentUpdateWithWhereUniqueWithoutRegistrantInput | BookingSegmentUpdateWithWhereUniqueWithoutRegistrantInput[]
    updateMany?: BookingSegmentUpdateManyWithWhereWithoutRegistrantInput | BookingSegmentUpdateManyWithWhereWithoutRegistrantInput[]
    deleteMany?: BookingSegmentScalarWhereInput | BookingSegmentScalarWhereInput[]
  }

  export type WaitingListUpdateOneWithoutRegistrantNestedInput = {
    create?: XOR<WaitingListCreateWithoutRegistrantInput, WaitingListUncheckedCreateWithoutRegistrantInput>
    connectOrCreate?: WaitingListCreateOrConnectWithoutRegistrantInput
    upsert?: WaitingListUpsertWithoutRegistrantInput
    disconnect?: WaitingListWhereInput | boolean
    delete?: WaitingListWhereInput | boolean
    connect?: WaitingListWhereUniqueInput
    update?: XOR<XOR<WaitingListUpdateToOneWithWhereWithoutRegistrantInput, WaitingListUpdateWithoutRegistrantInput>, WaitingListUncheckedUpdateWithoutRegistrantInput>
  }

  export type BookingSegmentUncheckedUpdateManyWithoutRegistrantNestedInput = {
    create?: XOR<BookingSegmentCreateWithoutRegistrantInput, BookingSegmentUncheckedCreateWithoutRegistrantInput> | BookingSegmentCreateWithoutRegistrantInput[] | BookingSegmentUncheckedCreateWithoutRegistrantInput[]
    connectOrCreate?: BookingSegmentCreateOrConnectWithoutRegistrantInput | BookingSegmentCreateOrConnectWithoutRegistrantInput[]
    upsert?: BookingSegmentUpsertWithWhereUniqueWithoutRegistrantInput | BookingSegmentUpsertWithWhereUniqueWithoutRegistrantInput[]
    createMany?: BookingSegmentCreateManyRegistrantInputEnvelope
    set?: BookingSegmentWhereUniqueInput | BookingSegmentWhereUniqueInput[]
    disconnect?: BookingSegmentWhereUniqueInput | BookingSegmentWhereUniqueInput[]
    delete?: BookingSegmentWhereUniqueInput | BookingSegmentWhereUniqueInput[]
    connect?: BookingSegmentWhereUniqueInput | BookingSegmentWhereUniqueInput[]
    update?: BookingSegmentUpdateWithWhereUniqueWithoutRegistrantInput | BookingSegmentUpdateWithWhereUniqueWithoutRegistrantInput[]
    updateMany?: BookingSegmentUpdateManyWithWhereWithoutRegistrantInput | BookingSegmentUpdateManyWithWhereWithoutRegistrantInput[]
    deleteMany?: BookingSegmentScalarWhereInput | BookingSegmentScalarWhereInput[]
  }

  export type WaitingListUncheckedUpdateOneWithoutRegistrantNestedInput = {
    create?: XOR<WaitingListCreateWithoutRegistrantInput, WaitingListUncheckedCreateWithoutRegistrantInput>
    connectOrCreate?: WaitingListCreateOrConnectWithoutRegistrantInput
    upsert?: WaitingListUpsertWithoutRegistrantInput
    disconnect?: WaitingListWhereInput | boolean
    delete?: WaitingListWhereInput | boolean
    connect?: WaitingListWhereUniqueInput
    update?: XOR<XOR<WaitingListUpdateToOneWithWhereWithoutRegistrantInput, WaitingListUpdateWithoutRegistrantInput>, WaitingListUncheckedUpdateWithoutRegistrantInput>
  }

  export type RegistrantCreateNestedOneWithoutSegmentsInput = {
    create?: XOR<RegistrantCreateWithoutSegmentsInput, RegistrantUncheckedCreateWithoutSegmentsInput>
    connectOrCreate?: RegistrantCreateOrConnectWithoutSegmentsInput
    connect?: RegistrantWhereUniqueInput
  }

  export type RouteCreateNestedOneWithoutSegmentsInput = {
    create?: XOR<RouteCreateWithoutSegmentsInput, RouteUncheckedCreateWithoutSegmentsInput>
    connectOrCreate?: RouteCreateOrConnectWithoutSegmentsInput
    connect?: RouteWhereUniqueInput
  }

  export type RegistrantUpdateOneRequiredWithoutSegmentsNestedInput = {
    create?: XOR<RegistrantCreateWithoutSegmentsInput, RegistrantUncheckedCreateWithoutSegmentsInput>
    connectOrCreate?: RegistrantCreateOrConnectWithoutSegmentsInput
    upsert?: RegistrantUpsertWithoutSegmentsInput
    connect?: RegistrantWhereUniqueInput
    update?: XOR<XOR<RegistrantUpdateToOneWithWhereWithoutSegmentsInput, RegistrantUpdateWithoutSegmentsInput>, RegistrantUncheckedUpdateWithoutSegmentsInput>
  }

  export type RouteUpdateOneRequiredWithoutSegmentsNestedInput = {
    create?: XOR<RouteCreateWithoutSegmentsInput, RouteUncheckedCreateWithoutSegmentsInput>
    connectOrCreate?: RouteCreateOrConnectWithoutSegmentsInput
    upsert?: RouteUpsertWithoutSegmentsInput
    connect?: RouteWhereUniqueInput
    update?: XOR<XOR<RouteUpdateToOneWithWhereWithoutSegmentsInput, RouteUpdateWithoutSegmentsInput>, RouteUncheckedUpdateWithoutSegmentsInput>
  }

  export type WaitingListCreaterequiredRouteIdsInput = {
    set: number[]
  }

  export type RegistrantCreateNestedOneWithoutWaitingListEntryInput = {
    create?: XOR<RegistrantCreateWithoutWaitingListEntryInput, RegistrantUncheckedCreateWithoutWaitingListEntryInput>
    connectOrCreate?: RegistrantCreateOrConnectWithoutWaitingListEntryInput
    connect?: RegistrantWhereUniqueInput
  }

  export type WaitingListUpdaterequiredRouteIdsInput = {
    set?: number[]
    push?: number | number[]
  }

  export type RegistrantUpdateOneRequiredWithoutWaitingListEntryNestedInput = {
    create?: XOR<RegistrantCreateWithoutWaitingListEntryInput, RegistrantUncheckedCreateWithoutWaitingListEntryInput>
    connectOrCreate?: RegistrantCreateOrConnectWithoutWaitingListEntryInput
    upsert?: RegistrantUpsertWithoutWaitingListEntryInput
    connect?: RegistrantWhereUniqueInput
    update?: XOR<XOR<RegistrantUpdateToOneWithWhereWithoutWaitingListEntryInput, RegistrantUpdateWithoutWaitingListEntryInput>, RegistrantUncheckedUpdateWithoutWaitingListEntryInput>
  }

  export type EventCreateNestedOneWithoutTripLinesInput = {
    create?: XOR<EventCreateWithoutTripLinesInput, EventUncheckedCreateWithoutTripLinesInput>
    connectOrCreate?: EventCreateOrConnectWithoutTripLinesInput
    connect?: EventWhereUniqueInput
  }

  export type TripLineStopCreateNestedManyWithoutTripLineInput = {
    create?: XOR<TripLineStopCreateWithoutTripLineInput, TripLineStopUncheckedCreateWithoutTripLineInput> | TripLineStopCreateWithoutTripLineInput[] | TripLineStopUncheckedCreateWithoutTripLineInput[]
    connectOrCreate?: TripLineStopCreateOrConnectWithoutTripLineInput | TripLineStopCreateOrConnectWithoutTripLineInput[]
    createMany?: TripLineStopCreateManyTripLineInputEnvelope
    connect?: TripLineStopWhereUniqueInput | TripLineStopWhereUniqueInput[]
  }

  export type RouteTripLineCreateNestedManyWithoutTripLineInput = {
    create?: XOR<RouteTripLineCreateWithoutTripLineInput, RouteTripLineUncheckedCreateWithoutTripLineInput> | RouteTripLineCreateWithoutTripLineInput[] | RouteTripLineUncheckedCreateWithoutTripLineInput[]
    connectOrCreate?: RouteTripLineCreateOrConnectWithoutTripLineInput | RouteTripLineCreateOrConnectWithoutTripLineInput[]
    createMany?: RouteTripLineCreateManyTripLineInputEnvelope
    connect?: RouteTripLineWhereUniqueInput | RouteTripLineWhereUniqueInput[]
  }

  export type TripLineStopUncheckedCreateNestedManyWithoutTripLineInput = {
    create?: XOR<TripLineStopCreateWithoutTripLineInput, TripLineStopUncheckedCreateWithoutTripLineInput> | TripLineStopCreateWithoutTripLineInput[] | TripLineStopUncheckedCreateWithoutTripLineInput[]
    connectOrCreate?: TripLineStopCreateOrConnectWithoutTripLineInput | TripLineStopCreateOrConnectWithoutTripLineInput[]
    createMany?: TripLineStopCreateManyTripLineInputEnvelope
    connect?: TripLineStopWhereUniqueInput | TripLineStopWhereUniqueInput[]
  }

  export type RouteTripLineUncheckedCreateNestedManyWithoutTripLineInput = {
    create?: XOR<RouteTripLineCreateWithoutTripLineInput, RouteTripLineUncheckedCreateWithoutTripLineInput> | RouteTripLineCreateWithoutTripLineInput[] | RouteTripLineUncheckedCreateWithoutTripLineInput[]
    connectOrCreate?: RouteTripLineCreateOrConnectWithoutTripLineInput | RouteTripLineCreateOrConnectWithoutTripLineInput[]
    createMany?: RouteTripLineCreateManyTripLineInputEnvelope
    connect?: RouteTripLineWhereUniqueInput | RouteTripLineWhereUniqueInput[]
  }

  export type EventUpdateOneRequiredWithoutTripLinesNestedInput = {
    create?: XOR<EventCreateWithoutTripLinesInput, EventUncheckedCreateWithoutTripLinesInput>
    connectOrCreate?: EventCreateOrConnectWithoutTripLinesInput
    upsert?: EventUpsertWithoutTripLinesInput
    connect?: EventWhereUniqueInput
    update?: XOR<XOR<EventUpdateToOneWithWhereWithoutTripLinesInput, EventUpdateWithoutTripLinesInput>, EventUncheckedUpdateWithoutTripLinesInput>
  }

  export type TripLineStopUpdateManyWithoutTripLineNestedInput = {
    create?: XOR<TripLineStopCreateWithoutTripLineInput, TripLineStopUncheckedCreateWithoutTripLineInput> | TripLineStopCreateWithoutTripLineInput[] | TripLineStopUncheckedCreateWithoutTripLineInput[]
    connectOrCreate?: TripLineStopCreateOrConnectWithoutTripLineInput | TripLineStopCreateOrConnectWithoutTripLineInput[]
    upsert?: TripLineStopUpsertWithWhereUniqueWithoutTripLineInput | TripLineStopUpsertWithWhereUniqueWithoutTripLineInput[]
    createMany?: TripLineStopCreateManyTripLineInputEnvelope
    set?: TripLineStopWhereUniqueInput | TripLineStopWhereUniqueInput[]
    disconnect?: TripLineStopWhereUniqueInput | TripLineStopWhereUniqueInput[]
    delete?: TripLineStopWhereUniqueInput | TripLineStopWhereUniqueInput[]
    connect?: TripLineStopWhereUniqueInput | TripLineStopWhereUniqueInput[]
    update?: TripLineStopUpdateWithWhereUniqueWithoutTripLineInput | TripLineStopUpdateWithWhereUniqueWithoutTripLineInput[]
    updateMany?: TripLineStopUpdateManyWithWhereWithoutTripLineInput | TripLineStopUpdateManyWithWhereWithoutTripLineInput[]
    deleteMany?: TripLineStopScalarWhereInput | TripLineStopScalarWhereInput[]
  }

  export type RouteTripLineUpdateManyWithoutTripLineNestedInput = {
    create?: XOR<RouteTripLineCreateWithoutTripLineInput, RouteTripLineUncheckedCreateWithoutTripLineInput> | RouteTripLineCreateWithoutTripLineInput[] | RouteTripLineUncheckedCreateWithoutTripLineInput[]
    connectOrCreate?: RouteTripLineCreateOrConnectWithoutTripLineInput | RouteTripLineCreateOrConnectWithoutTripLineInput[]
    upsert?: RouteTripLineUpsertWithWhereUniqueWithoutTripLineInput | RouteTripLineUpsertWithWhereUniqueWithoutTripLineInput[]
    createMany?: RouteTripLineCreateManyTripLineInputEnvelope
    set?: RouteTripLineWhereUniqueInput | RouteTripLineWhereUniqueInput[]
    disconnect?: RouteTripLineWhereUniqueInput | RouteTripLineWhereUniqueInput[]
    delete?: RouteTripLineWhereUniqueInput | RouteTripLineWhereUniqueInput[]
    connect?: RouteTripLineWhereUniqueInput | RouteTripLineWhereUniqueInput[]
    update?: RouteTripLineUpdateWithWhereUniqueWithoutTripLineInput | RouteTripLineUpdateWithWhereUniqueWithoutTripLineInput[]
    updateMany?: RouteTripLineUpdateManyWithWhereWithoutTripLineInput | RouteTripLineUpdateManyWithWhereWithoutTripLineInput[]
    deleteMany?: RouteTripLineScalarWhereInput | RouteTripLineScalarWhereInput[]
  }

  export type TripLineStopUncheckedUpdateManyWithoutTripLineNestedInput = {
    create?: XOR<TripLineStopCreateWithoutTripLineInput, TripLineStopUncheckedCreateWithoutTripLineInput> | TripLineStopCreateWithoutTripLineInput[] | TripLineStopUncheckedCreateWithoutTripLineInput[]
    connectOrCreate?: TripLineStopCreateOrConnectWithoutTripLineInput | TripLineStopCreateOrConnectWithoutTripLineInput[]
    upsert?: TripLineStopUpsertWithWhereUniqueWithoutTripLineInput | TripLineStopUpsertWithWhereUniqueWithoutTripLineInput[]
    createMany?: TripLineStopCreateManyTripLineInputEnvelope
    set?: TripLineStopWhereUniqueInput | TripLineStopWhereUniqueInput[]
    disconnect?: TripLineStopWhereUniqueInput | TripLineStopWhereUniqueInput[]
    delete?: TripLineStopWhereUniqueInput | TripLineStopWhereUniqueInput[]
    connect?: TripLineStopWhereUniqueInput | TripLineStopWhereUniqueInput[]
    update?: TripLineStopUpdateWithWhereUniqueWithoutTripLineInput | TripLineStopUpdateWithWhereUniqueWithoutTripLineInput[]
    updateMany?: TripLineStopUpdateManyWithWhereWithoutTripLineInput | TripLineStopUpdateManyWithWhereWithoutTripLineInput[]
    deleteMany?: TripLineStopScalarWhereInput | TripLineStopScalarWhereInput[]
  }

  export type RouteTripLineUncheckedUpdateManyWithoutTripLineNestedInput = {
    create?: XOR<RouteTripLineCreateWithoutTripLineInput, RouteTripLineUncheckedCreateWithoutTripLineInput> | RouteTripLineCreateWithoutTripLineInput[] | RouteTripLineUncheckedCreateWithoutTripLineInput[]
    connectOrCreate?: RouteTripLineCreateOrConnectWithoutTripLineInput | RouteTripLineCreateOrConnectWithoutTripLineInput[]
    upsert?: RouteTripLineUpsertWithWhereUniqueWithoutTripLineInput | RouteTripLineUpsertWithWhereUniqueWithoutTripLineInput[]
    createMany?: RouteTripLineCreateManyTripLineInputEnvelope
    set?: RouteTripLineWhereUniqueInput | RouteTripLineWhereUniqueInput[]
    disconnect?: RouteTripLineWhereUniqueInput | RouteTripLineWhereUniqueInput[]
    delete?: RouteTripLineWhereUniqueInput | RouteTripLineWhereUniqueInput[]
    connect?: RouteTripLineWhereUniqueInput | RouteTripLineWhereUniqueInput[]
    update?: RouteTripLineUpdateWithWhereUniqueWithoutTripLineInput | RouteTripLineUpdateWithWhereUniqueWithoutTripLineInput[]
    updateMany?: RouteTripLineUpdateManyWithWhereWithoutTripLineInput | RouteTripLineUpdateManyWithWhereWithoutTripLineInput[]
    deleteMany?: RouteTripLineScalarWhereInput | RouteTripLineScalarWhereInput[]
  }

  export type TripLineCreateNestedOneWithoutStopsInput = {
    create?: XOR<TripLineCreateWithoutStopsInput, TripLineUncheckedCreateWithoutStopsInput>
    connectOrCreate?: TripLineCreateOrConnectWithoutStopsInput
    connect?: TripLineWhereUniqueInput
  }

  export type DestinationCreateNestedOneWithoutTripLineStopsInput = {
    create?: XOR<DestinationCreateWithoutTripLineStopsInput, DestinationUncheckedCreateWithoutTripLineStopsInput>
    connectOrCreate?: DestinationCreateOrConnectWithoutTripLineStopsInput
    connect?: DestinationWhereUniqueInput
  }

  export type TripLineUpdateOneRequiredWithoutStopsNestedInput = {
    create?: XOR<TripLineCreateWithoutStopsInput, TripLineUncheckedCreateWithoutStopsInput>
    connectOrCreate?: TripLineCreateOrConnectWithoutStopsInput
    upsert?: TripLineUpsertWithoutStopsInput
    connect?: TripLineWhereUniqueInput
    update?: XOR<XOR<TripLineUpdateToOneWithWhereWithoutStopsInput, TripLineUpdateWithoutStopsInput>, TripLineUncheckedUpdateWithoutStopsInput>
  }

  export type DestinationUpdateOneRequiredWithoutTripLineStopsNestedInput = {
    create?: XOR<DestinationCreateWithoutTripLineStopsInput, DestinationUncheckedCreateWithoutTripLineStopsInput>
    connectOrCreate?: DestinationCreateOrConnectWithoutTripLineStopsInput
    upsert?: DestinationUpsertWithoutTripLineStopsInput
    connect?: DestinationWhereUniqueInput
    update?: XOR<XOR<DestinationUpdateToOneWithWhereWithoutTripLineStopsInput, DestinationUpdateWithoutTripLineStopsInput>, DestinationUncheckedUpdateWithoutTripLineStopsInput>
  }

  export type RouteCreateNestedOneWithoutTripLinesInput = {
    create?: XOR<RouteCreateWithoutTripLinesInput, RouteUncheckedCreateWithoutTripLinesInput>
    connectOrCreate?: RouteCreateOrConnectWithoutTripLinesInput
    connect?: RouteWhereUniqueInput
  }

  export type TripLineCreateNestedOneWithoutRoutesInput = {
    create?: XOR<TripLineCreateWithoutRoutesInput, TripLineUncheckedCreateWithoutRoutesInput>
    connectOrCreate?: TripLineCreateOrConnectWithoutRoutesInput
    connect?: TripLineWhereUniqueInput
  }

  export type RouteUpdateOneRequiredWithoutTripLinesNestedInput = {
    create?: XOR<RouteCreateWithoutTripLinesInput, RouteUncheckedCreateWithoutTripLinesInput>
    connectOrCreate?: RouteCreateOrConnectWithoutTripLinesInput
    upsert?: RouteUpsertWithoutTripLinesInput
    connect?: RouteWhereUniqueInput
    update?: XOR<XOR<RouteUpdateToOneWithWhereWithoutTripLinesInput, RouteUpdateWithoutTripLinesInput>, RouteUncheckedUpdateWithoutTripLinesInput>
  }

  export type TripLineUpdateOneRequiredWithoutRoutesNestedInput = {
    create?: XOR<TripLineCreateWithoutRoutesInput, TripLineUncheckedCreateWithoutRoutesInput>
    connectOrCreate?: TripLineCreateOrConnectWithoutRoutesInput
    upsert?: TripLineUpsertWithoutRoutesInput
    connect?: TripLineWhereUniqueInput
    update?: XOR<XOR<TripLineUpdateToOneWithWhereWithoutRoutesInput, TripLineUpdateWithoutRoutesInput>, TripLineUncheckedUpdateWithoutRoutesInput>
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

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedEnumBookingTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.BookingType | EnumBookingTypeFieldRefInput<$PrismaModel>
    in?: $Enums.BookingType[] | ListEnumBookingTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.BookingType[] | ListEnumBookingTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumBookingTypeFilter<$PrismaModel> | $Enums.BookingType
  }

  export type NestedEnumBookingTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.BookingType | EnumBookingTypeFieldRefInput<$PrismaModel>
    in?: $Enums.BookingType[] | ListEnumBookingTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.BookingType[] | ListEnumBookingTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumBookingTypeWithAggregatesFilter<$PrismaModel> | $Enums.BookingType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumBookingTypeFilter<$PrismaModel>
    _max?: NestedEnumBookingTypeFilter<$PrismaModel>
  }

  export type DestinationCreateWithoutEventInput = {
    name: string
    city?: string | null
    region?: string | null
    code?: string | null
    quota: number
    isOpen?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    Armada?: ArmadaCreateNestedManyWithoutDestinationInput
    buses?: BusCreateNestedManyWithoutDestinationInput
    routesFrom?: RouteCreateNestedManyWithoutOriginInput
    routesTo?: RouteCreateNestedManyWithoutDestinationInput
    tripLineStops?: TripLineStopCreateNestedManyWithoutDestinationInput
  }

  export type DestinationUncheckedCreateWithoutEventInput = {
    id?: number
    name: string
    city?: string | null
    region?: string | null
    code?: string | null
    quota: number
    isOpen?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    Armada?: ArmadaUncheckedCreateNestedManyWithoutDestinationInput
    buses?: BusUncheckedCreateNestedManyWithoutDestinationInput
    routesFrom?: RouteUncheckedCreateNestedManyWithoutOriginInput
    routesTo?: RouteUncheckedCreateNestedManyWithoutDestinationInput
    tripLineStops?: TripLineStopUncheckedCreateNestedManyWithoutDestinationInput
  }

  export type DestinationCreateOrConnectWithoutEventInput = {
    where: DestinationWhereUniqueInput
    create: XOR<DestinationCreateWithoutEventInput, DestinationUncheckedCreateWithoutEventInput>
  }

  export type DestinationCreateManyEventInputEnvelope = {
    data: DestinationCreateManyEventInput | DestinationCreateManyEventInput[]
    skipDuplicates?: boolean
  }

  export type RouteCreateWithoutEventInput = {
    capacityTotal?: number
    capacityUsed?: number
    quota?: number
    price?: Decimal | DecimalJsLike | number | string
    duration?: number | null
    departureDate?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    transportGroup?: TransportGroupCreateNestedOneWithoutRoutesInput
    bus?: BusCreateNestedOneWithoutRoutesInput
    origin: DestinationCreateNestedOneWithoutRoutesFromInput
    destination: DestinationCreateNestedOneWithoutRoutesToInput
    segments?: BookingSegmentCreateNestedManyWithoutRouteInput
    tripLines?: RouteTripLineCreateNestedManyWithoutRouteInput
  }

  export type RouteUncheckedCreateWithoutEventInput = {
    id?: number
    originId: number
    destinationId: number
    transportGroupId?: number
    capacityTotal?: number
    capacityUsed?: number
    quota?: number
    busId?: number | null
    price?: Decimal | DecimalJsLike | number | string
    duration?: number | null
    departureDate?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    segments?: BookingSegmentUncheckedCreateNestedManyWithoutRouteInput
    tripLines?: RouteTripLineUncheckedCreateNestedManyWithoutRouteInput
  }

  export type RouteCreateOrConnectWithoutEventInput = {
    where: RouteWhereUniqueInput
    create: XOR<RouteCreateWithoutEventInput, RouteUncheckedCreateWithoutEventInput>
  }

  export type RouteCreateManyEventInputEnvelope = {
    data: RouteCreateManyEventInput | RouteCreateManyEventInput[]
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
    bookingType?: $Enums.BookingType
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
    segments?: BookingSegmentCreateNestedManyWithoutRegistrantInput
    waitingListEntry?: WaitingListCreateNestedOneWithoutRegistrantInput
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
    bookingType?: $Enums.BookingType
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
    segments?: BookingSegmentUncheckedCreateNestedManyWithoutRegistrantInput
    waitingListEntry?: WaitingListUncheckedCreateNestedOneWithoutRegistrantInput
  }

  export type RegistrantCreateOrConnectWithoutEventInput = {
    where: RegistrantWhereUniqueInput
    create: XOR<RegistrantCreateWithoutEventInput, RegistrantUncheckedCreateWithoutEventInput>
  }

  export type RegistrantCreateManyEventInputEnvelope = {
    data: RegistrantCreateManyEventInput | RegistrantCreateManyEventInput[]
    skipDuplicates?: boolean
  }

  export type TripLineCreateWithoutEventInput = {
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    stops?: TripLineStopCreateNestedManyWithoutTripLineInput
    routes?: RouteTripLineCreateNestedManyWithoutTripLineInput
  }

  export type TripLineUncheckedCreateWithoutEventInput = {
    id?: number
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    stops?: TripLineStopUncheckedCreateNestedManyWithoutTripLineInput
    routes?: RouteTripLineUncheckedCreateNestedManyWithoutTripLineInput
  }

  export type TripLineCreateOrConnectWithoutEventInput = {
    where: TripLineWhereUniqueInput
    create: XOR<TripLineCreateWithoutEventInput, TripLineUncheckedCreateWithoutEventInput>
  }

  export type TripLineCreateManyEventInputEnvelope = {
    data: TripLineCreateManyEventInput | TripLineCreateManyEventInput[]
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
    city?: StringNullableFilter<"Destination"> | string | null
    region?: StringNullableFilter<"Destination"> | string | null
    code?: StringNullableFilter<"Destination"> | string | null
    quota?: IntFilter<"Destination"> | number
    isOpen?: BoolFilter<"Destination"> | boolean
    eventId?: IntFilter<"Destination"> | number
    createdAt?: DateTimeFilter<"Destination"> | Date | string
    updatedAt?: DateTimeFilter<"Destination"> | Date | string
  }

  export type RouteUpsertWithWhereUniqueWithoutEventInput = {
    where: RouteWhereUniqueInput
    update: XOR<RouteUpdateWithoutEventInput, RouteUncheckedUpdateWithoutEventInput>
    create: XOR<RouteCreateWithoutEventInput, RouteUncheckedCreateWithoutEventInput>
  }

  export type RouteUpdateWithWhereUniqueWithoutEventInput = {
    where: RouteWhereUniqueInput
    data: XOR<RouteUpdateWithoutEventInput, RouteUncheckedUpdateWithoutEventInput>
  }

  export type RouteUpdateManyWithWhereWithoutEventInput = {
    where: RouteScalarWhereInput
    data: XOR<RouteUpdateManyMutationInput, RouteUncheckedUpdateManyWithoutEventInput>
  }

  export type RouteScalarWhereInput = {
    AND?: RouteScalarWhereInput | RouteScalarWhereInput[]
    OR?: RouteScalarWhereInput[]
    NOT?: RouteScalarWhereInput | RouteScalarWhereInput[]
    id?: IntFilter<"Route"> | number
    eventId?: IntFilter<"Route"> | number
    originId?: IntFilter<"Route"> | number
    destinationId?: IntFilter<"Route"> | number
    transportGroupId?: IntFilter<"Route"> | number
    capacityTotal?: IntFilter<"Route"> | number
    capacityUsed?: IntFilter<"Route"> | number
    quota?: IntFilter<"Route"> | number
    busId?: IntNullableFilter<"Route"> | number | null
    price?: DecimalFilter<"Route"> | Decimal | DecimalJsLike | number | string
    duration?: IntNullableFilter<"Route"> | number | null
    departureDate?: DateTimeNullableFilter<"Route"> | Date | string | null
    isActive?: BoolFilter<"Route"> | boolean
    createdAt?: DateTimeFilter<"Route"> | Date | string
    updatedAt?: DateTimeFilter<"Route"> | Date | string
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
    bookingType?: EnumBookingTypeFilter<"Registrant"> | $Enums.BookingType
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

  export type TripLineUpsertWithWhereUniqueWithoutEventInput = {
    where: TripLineWhereUniqueInput
    update: XOR<TripLineUpdateWithoutEventInput, TripLineUncheckedUpdateWithoutEventInput>
    create: XOR<TripLineCreateWithoutEventInput, TripLineUncheckedCreateWithoutEventInput>
  }

  export type TripLineUpdateWithWhereUniqueWithoutEventInput = {
    where: TripLineWhereUniqueInput
    data: XOR<TripLineUpdateWithoutEventInput, TripLineUncheckedUpdateWithoutEventInput>
  }

  export type TripLineUpdateManyWithWhereWithoutEventInput = {
    where: TripLineScalarWhereInput
    data: XOR<TripLineUpdateManyMutationInput, TripLineUncheckedUpdateManyWithoutEventInput>
  }

  export type TripLineScalarWhereInput = {
    AND?: TripLineScalarWhereInput | TripLineScalarWhereInput[]
    OR?: TripLineScalarWhereInput[]
    NOT?: TripLineScalarWhereInput | TripLineScalarWhereInput[]
    id?: IntFilter<"TripLine"> | number
    name?: StringFilter<"TripLine"> | string
    eventId?: IntFilter<"TripLine"> | number
    createdAt?: DateTimeFilter<"TripLine"> | Date | string
    updatedAt?: DateTimeFilter<"TripLine"> | Date | string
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
    routes?: RouteCreateNestedManyWithoutEventInput
    registrants?: RegistrantCreateNestedManyWithoutEventInput
    tripLines?: TripLineCreateNestedManyWithoutEventInput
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
    routes?: RouteUncheckedCreateNestedManyWithoutEventInput
    registrants?: RegistrantUncheckedCreateNestedManyWithoutEventInput
    tripLines?: TripLineUncheckedCreateNestedManyWithoutEventInput
  }

  export type EventCreateOrConnectWithoutDestinationsInput = {
    where: EventWhereUniqueInput
    create: XOR<EventCreateWithoutDestinationsInput, EventUncheckedCreateWithoutDestinationsInput>
  }

  export type ArmadaCreateWithoutDestinationInput = {
    name: string
    address?: string | null
    phone?: string | null
    terminal?: string | null
    status?: boolean
    createdAt?: Date | string
    updatedAt: Date | string
    Bus?: BusCreateNestedManyWithoutArmadaInput
  }

  export type ArmadaUncheckedCreateWithoutDestinationInput = {
    id?: number
    name: string
    address?: string | null
    phone?: string | null
    terminal?: string | null
    status?: boolean
    createdAt?: Date | string
    updatedAt: Date | string
    Bus?: BusUncheckedCreateNestedManyWithoutArmadaInput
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
    Armada?: ArmadaCreateNestedOneWithoutBusInput
    transportGroup?: TransportGroupCreateNestedOneWithoutBusesInput
    registrants?: RegistrantCreateNestedManyWithoutBusInput
    routes?: RouteCreateNestedManyWithoutBusInput
  }

  export type BusUncheckedCreateWithoutDestinationInput = {
    id?: number
    name: string
    nopol: string
    seats: number
    createdAt?: Date | string
    updatedAt?: Date | string
    armadaId?: number | null
    transportGroupId?: number | null
    status?: string
    registrants?: RegistrantUncheckedCreateNestedManyWithoutBusInput
    routes?: RouteUncheckedCreateNestedManyWithoutBusInput
  }

  export type BusCreateOrConnectWithoutDestinationInput = {
    where: BusWhereUniqueInput
    create: XOR<BusCreateWithoutDestinationInput, BusUncheckedCreateWithoutDestinationInput>
  }

  export type BusCreateManyDestinationInputEnvelope = {
    data: BusCreateManyDestinationInput | BusCreateManyDestinationInput[]
    skipDuplicates?: boolean
  }

  export type RouteCreateWithoutOriginInput = {
    capacityTotal?: number
    capacityUsed?: number
    quota?: number
    price?: Decimal | DecimalJsLike | number | string
    duration?: number | null
    departureDate?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    event?: EventCreateNestedOneWithoutRoutesInput
    transportGroup?: TransportGroupCreateNestedOneWithoutRoutesInput
    bus?: BusCreateNestedOneWithoutRoutesInput
    destination: DestinationCreateNestedOneWithoutRoutesToInput
    segments?: BookingSegmentCreateNestedManyWithoutRouteInput
    tripLines?: RouteTripLineCreateNestedManyWithoutRouteInput
  }

  export type RouteUncheckedCreateWithoutOriginInput = {
    id?: number
    eventId?: number
    destinationId: number
    transportGroupId?: number
    capacityTotal?: number
    capacityUsed?: number
    quota?: number
    busId?: number | null
    price?: Decimal | DecimalJsLike | number | string
    duration?: number | null
    departureDate?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    segments?: BookingSegmentUncheckedCreateNestedManyWithoutRouteInput
    tripLines?: RouteTripLineUncheckedCreateNestedManyWithoutRouteInput
  }

  export type RouteCreateOrConnectWithoutOriginInput = {
    where: RouteWhereUniqueInput
    create: XOR<RouteCreateWithoutOriginInput, RouteUncheckedCreateWithoutOriginInput>
  }

  export type RouteCreateManyOriginInputEnvelope = {
    data: RouteCreateManyOriginInput | RouteCreateManyOriginInput[]
    skipDuplicates?: boolean
  }

  export type RouteCreateWithoutDestinationInput = {
    capacityTotal?: number
    capacityUsed?: number
    quota?: number
    price?: Decimal | DecimalJsLike | number | string
    duration?: number | null
    departureDate?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    event?: EventCreateNestedOneWithoutRoutesInput
    transportGroup?: TransportGroupCreateNestedOneWithoutRoutesInput
    bus?: BusCreateNestedOneWithoutRoutesInput
    origin: DestinationCreateNestedOneWithoutRoutesFromInput
    segments?: BookingSegmentCreateNestedManyWithoutRouteInput
    tripLines?: RouteTripLineCreateNestedManyWithoutRouteInput
  }

  export type RouteUncheckedCreateWithoutDestinationInput = {
    id?: number
    eventId?: number
    originId: number
    transportGroupId?: number
    capacityTotal?: number
    capacityUsed?: number
    quota?: number
    busId?: number | null
    price?: Decimal | DecimalJsLike | number | string
    duration?: number | null
    departureDate?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    segments?: BookingSegmentUncheckedCreateNestedManyWithoutRouteInput
    tripLines?: RouteTripLineUncheckedCreateNestedManyWithoutRouteInput
  }

  export type RouteCreateOrConnectWithoutDestinationInput = {
    where: RouteWhereUniqueInput
    create: XOR<RouteCreateWithoutDestinationInput, RouteUncheckedCreateWithoutDestinationInput>
  }

  export type RouteCreateManyDestinationInputEnvelope = {
    data: RouteCreateManyDestinationInput | RouteCreateManyDestinationInput[]
    skipDuplicates?: boolean
  }

  export type TripLineStopCreateWithoutDestinationInput = {
    stopOrder: number
    tripLine: TripLineCreateNestedOneWithoutStopsInput
  }

  export type TripLineStopUncheckedCreateWithoutDestinationInput = {
    id?: number
    tripLineId: number
    stopOrder: number
  }

  export type TripLineStopCreateOrConnectWithoutDestinationInput = {
    where: TripLineStopWhereUniqueInput
    create: XOR<TripLineStopCreateWithoutDestinationInput, TripLineStopUncheckedCreateWithoutDestinationInput>
  }

  export type TripLineStopCreateManyDestinationInputEnvelope = {
    data: TripLineStopCreateManyDestinationInput | TripLineStopCreateManyDestinationInput[]
    skipDuplicates?: boolean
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
    routes?: RouteUpdateManyWithoutEventNestedInput
    registrants?: RegistrantUpdateManyWithoutEventNestedInput
    tripLines?: TripLineUpdateManyWithoutEventNestedInput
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
    routes?: RouteUncheckedUpdateManyWithoutEventNestedInput
    registrants?: RegistrantUncheckedUpdateManyWithoutEventNestedInput
    tripLines?: TripLineUncheckedUpdateManyWithoutEventNestedInput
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
    armadaId?: IntNullableFilter<"Bus"> | number | null
    transportGroupId?: IntNullableFilter<"Bus"> | number | null
    status?: StringFilter<"Bus"> | string
  }

  export type RouteUpsertWithWhereUniqueWithoutOriginInput = {
    where: RouteWhereUniqueInput
    update: XOR<RouteUpdateWithoutOriginInput, RouteUncheckedUpdateWithoutOriginInput>
    create: XOR<RouteCreateWithoutOriginInput, RouteUncheckedCreateWithoutOriginInput>
  }

  export type RouteUpdateWithWhereUniqueWithoutOriginInput = {
    where: RouteWhereUniqueInput
    data: XOR<RouteUpdateWithoutOriginInput, RouteUncheckedUpdateWithoutOriginInput>
  }

  export type RouteUpdateManyWithWhereWithoutOriginInput = {
    where: RouteScalarWhereInput
    data: XOR<RouteUpdateManyMutationInput, RouteUncheckedUpdateManyWithoutOriginInput>
  }

  export type RouteUpsertWithWhereUniqueWithoutDestinationInput = {
    where: RouteWhereUniqueInput
    update: XOR<RouteUpdateWithoutDestinationInput, RouteUncheckedUpdateWithoutDestinationInput>
    create: XOR<RouteCreateWithoutDestinationInput, RouteUncheckedCreateWithoutDestinationInput>
  }

  export type RouteUpdateWithWhereUniqueWithoutDestinationInput = {
    where: RouteWhereUniqueInput
    data: XOR<RouteUpdateWithoutDestinationInput, RouteUncheckedUpdateWithoutDestinationInput>
  }

  export type RouteUpdateManyWithWhereWithoutDestinationInput = {
    where: RouteScalarWhereInput
    data: XOR<RouteUpdateManyMutationInput, RouteUncheckedUpdateManyWithoutDestinationInput>
  }

  export type TripLineStopUpsertWithWhereUniqueWithoutDestinationInput = {
    where: TripLineStopWhereUniqueInput
    update: XOR<TripLineStopUpdateWithoutDestinationInput, TripLineStopUncheckedUpdateWithoutDestinationInput>
    create: XOR<TripLineStopCreateWithoutDestinationInput, TripLineStopUncheckedCreateWithoutDestinationInput>
  }

  export type TripLineStopUpdateWithWhereUniqueWithoutDestinationInput = {
    where: TripLineStopWhereUniqueInput
    data: XOR<TripLineStopUpdateWithoutDestinationInput, TripLineStopUncheckedUpdateWithoutDestinationInput>
  }

  export type TripLineStopUpdateManyWithWhereWithoutDestinationInput = {
    where: TripLineStopScalarWhereInput
    data: XOR<TripLineStopUpdateManyMutationInput, TripLineStopUncheckedUpdateManyWithoutDestinationInput>
  }

  export type TripLineStopScalarWhereInput = {
    AND?: TripLineStopScalarWhereInput | TripLineStopScalarWhereInput[]
    OR?: TripLineStopScalarWhereInput[]
    NOT?: TripLineStopScalarWhereInput | TripLineStopScalarWhereInput[]
    id?: IntFilter<"TripLineStop"> | number
    tripLineId?: IntFilter<"TripLineStop"> | number
    destinationId?: IntFilter<"TripLineStop"> | number
    stopOrder?: IntFilter<"TripLineStop"> | number
  }

  export type ArmadaCreateWithoutBusInput = {
    name: string
    address?: string | null
    phone?: string | null
    terminal?: string | null
    status?: boolean
    createdAt?: Date | string
    updatedAt: Date | string
    Destination: DestinationCreateNestedOneWithoutArmadaInput
  }

  export type ArmadaUncheckedCreateWithoutBusInput = {
    id?: number
    name: string
    address?: string | null
    phone?: string | null
    terminal?: string | null
    status?: boolean
    destinationId: number
    createdAt?: Date | string
    updatedAt: Date | string
  }

  export type ArmadaCreateOrConnectWithoutBusInput = {
    where: ArmadaWhereUniqueInput
    create: XOR<ArmadaCreateWithoutBusInput, ArmadaUncheckedCreateWithoutBusInput>
  }

  export type TransportGroupCreateWithoutBusesInput = {
    name: string
    type: string
    createdAt?: Date | string
    updatedAt?: Date | string
    routes?: RouteCreateNestedManyWithoutTransportGroupInput
  }

  export type TransportGroupUncheckedCreateWithoutBusesInput = {
    id?: number
    name: string
    type: string
    createdAt?: Date | string
    updatedAt?: Date | string
    routes?: RouteUncheckedCreateNestedManyWithoutTransportGroupInput
  }

  export type TransportGroupCreateOrConnectWithoutBusesInput = {
    where: TransportGroupWhereUniqueInput
    create: XOR<TransportGroupCreateWithoutBusesInput, TransportGroupUncheckedCreateWithoutBusesInput>
  }

  export type DestinationCreateWithoutBusesInput = {
    name: string
    city?: string | null
    region?: string | null
    code?: string | null
    quota: number
    isOpen?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    event: EventCreateNestedOneWithoutDestinationsInput
    Armada?: ArmadaCreateNestedManyWithoutDestinationInput
    routesFrom?: RouteCreateNestedManyWithoutOriginInput
    routesTo?: RouteCreateNestedManyWithoutDestinationInput
    tripLineStops?: TripLineStopCreateNestedManyWithoutDestinationInput
  }

  export type DestinationUncheckedCreateWithoutBusesInput = {
    id?: number
    name: string
    city?: string | null
    region?: string | null
    code?: string | null
    quota: number
    isOpen?: boolean
    eventId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    Armada?: ArmadaUncheckedCreateNestedManyWithoutDestinationInput
    routesFrom?: RouteUncheckedCreateNestedManyWithoutOriginInput
    routesTo?: RouteUncheckedCreateNestedManyWithoutDestinationInput
    tripLineStops?: TripLineStopUncheckedCreateNestedManyWithoutDestinationInput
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
    bookingType?: $Enums.BookingType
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
    segments?: BookingSegmentCreateNestedManyWithoutRegistrantInput
    waitingListEntry?: WaitingListCreateNestedOneWithoutRegistrantInput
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
    bookingType?: $Enums.BookingType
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
    segments?: BookingSegmentUncheckedCreateNestedManyWithoutRegistrantInput
    waitingListEntry?: WaitingListUncheckedCreateNestedOneWithoutRegistrantInput
  }

  export type RegistrantCreateOrConnectWithoutBusInput = {
    where: RegistrantWhereUniqueInput
    create: XOR<RegistrantCreateWithoutBusInput, RegistrantUncheckedCreateWithoutBusInput>
  }

  export type RegistrantCreateManyBusInputEnvelope = {
    data: RegistrantCreateManyBusInput | RegistrantCreateManyBusInput[]
    skipDuplicates?: boolean
  }

  export type RouteCreateWithoutBusInput = {
    capacityTotal?: number
    capacityUsed?: number
    quota?: number
    price?: Decimal | DecimalJsLike | number | string
    duration?: number | null
    departureDate?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    event?: EventCreateNestedOneWithoutRoutesInput
    transportGroup?: TransportGroupCreateNestedOneWithoutRoutesInput
    origin: DestinationCreateNestedOneWithoutRoutesFromInput
    destination: DestinationCreateNestedOneWithoutRoutesToInput
    segments?: BookingSegmentCreateNestedManyWithoutRouteInput
    tripLines?: RouteTripLineCreateNestedManyWithoutRouteInput
  }

  export type RouteUncheckedCreateWithoutBusInput = {
    id?: number
    eventId?: number
    originId: number
    destinationId: number
    transportGroupId?: number
    capacityTotal?: number
    capacityUsed?: number
    quota?: number
    price?: Decimal | DecimalJsLike | number | string
    duration?: number | null
    departureDate?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    segments?: BookingSegmentUncheckedCreateNestedManyWithoutRouteInput
    tripLines?: RouteTripLineUncheckedCreateNestedManyWithoutRouteInput
  }

  export type RouteCreateOrConnectWithoutBusInput = {
    where: RouteWhereUniqueInput
    create: XOR<RouteCreateWithoutBusInput, RouteUncheckedCreateWithoutBusInput>
  }

  export type RouteCreateManyBusInputEnvelope = {
    data: RouteCreateManyBusInput | RouteCreateManyBusInput[]
    skipDuplicates?: boolean
  }

  export type ArmadaUpsertWithoutBusInput = {
    update: XOR<ArmadaUpdateWithoutBusInput, ArmadaUncheckedUpdateWithoutBusInput>
    create: XOR<ArmadaCreateWithoutBusInput, ArmadaUncheckedCreateWithoutBusInput>
    where?: ArmadaWhereInput
  }

  export type ArmadaUpdateToOneWithWhereWithoutBusInput = {
    where?: ArmadaWhereInput
    data: XOR<ArmadaUpdateWithoutBusInput, ArmadaUncheckedUpdateWithoutBusInput>
  }

  export type ArmadaUpdateWithoutBusInput = {
    name?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    terminal?: NullableStringFieldUpdateOperationsInput | string | null
    status?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Destination?: DestinationUpdateOneRequiredWithoutArmadaNestedInput
  }

  export type ArmadaUncheckedUpdateWithoutBusInput = {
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

  export type TransportGroupUpsertWithoutBusesInput = {
    update: XOR<TransportGroupUpdateWithoutBusesInput, TransportGroupUncheckedUpdateWithoutBusesInput>
    create: XOR<TransportGroupCreateWithoutBusesInput, TransportGroupUncheckedCreateWithoutBusesInput>
    where?: TransportGroupWhereInput
  }

  export type TransportGroupUpdateToOneWithWhereWithoutBusesInput = {
    where?: TransportGroupWhereInput
    data: XOR<TransportGroupUpdateWithoutBusesInput, TransportGroupUncheckedUpdateWithoutBusesInput>
  }

  export type TransportGroupUpdateWithoutBusesInput = {
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    routes?: RouteUpdateManyWithoutTransportGroupNestedInput
  }

  export type TransportGroupUncheckedUpdateWithoutBusesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    routes?: RouteUncheckedUpdateManyWithoutTransportGroupNestedInput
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
    city?: NullableStringFieldUpdateOperationsInput | string | null
    region?: NullableStringFieldUpdateOperationsInput | string | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    event?: EventUpdateOneRequiredWithoutDestinationsNestedInput
    Armada?: ArmadaUpdateManyWithoutDestinationNestedInput
    routesFrom?: RouteUpdateManyWithoutOriginNestedInput
    routesTo?: RouteUpdateManyWithoutDestinationNestedInput
    tripLineStops?: TripLineStopUpdateManyWithoutDestinationNestedInput
  }

  export type DestinationUncheckedUpdateWithoutBusesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    city?: NullableStringFieldUpdateOperationsInput | string | null
    region?: NullableStringFieldUpdateOperationsInput | string | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    eventId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Armada?: ArmadaUncheckedUpdateManyWithoutDestinationNestedInput
    routesFrom?: RouteUncheckedUpdateManyWithoutOriginNestedInput
    routesTo?: RouteUncheckedUpdateManyWithoutDestinationNestedInput
    tripLineStops?: TripLineStopUncheckedUpdateManyWithoutDestinationNestedInput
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

  export type RouteUpsertWithWhereUniqueWithoutBusInput = {
    where: RouteWhereUniqueInput
    update: XOR<RouteUpdateWithoutBusInput, RouteUncheckedUpdateWithoutBusInput>
    create: XOR<RouteCreateWithoutBusInput, RouteUncheckedCreateWithoutBusInput>
  }

  export type RouteUpdateWithWhereUniqueWithoutBusInput = {
    where: RouteWhereUniqueInput
    data: XOR<RouteUpdateWithoutBusInput, RouteUncheckedUpdateWithoutBusInput>
  }

  export type RouteUpdateManyWithWhereWithoutBusInput = {
    where: RouteScalarWhereInput
    data: XOR<RouteUpdateManyMutationInput, RouteUncheckedUpdateManyWithoutBusInput>
  }

  export type DestinationCreateWithoutArmadaInput = {
    name: string
    city?: string | null
    region?: string | null
    code?: string | null
    quota: number
    isOpen?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    event: EventCreateNestedOneWithoutDestinationsInput
    buses?: BusCreateNestedManyWithoutDestinationInput
    routesFrom?: RouteCreateNestedManyWithoutOriginInput
    routesTo?: RouteCreateNestedManyWithoutDestinationInput
    tripLineStops?: TripLineStopCreateNestedManyWithoutDestinationInput
  }

  export type DestinationUncheckedCreateWithoutArmadaInput = {
    id?: number
    name: string
    city?: string | null
    region?: string | null
    code?: string | null
    quota: number
    isOpen?: boolean
    eventId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    buses?: BusUncheckedCreateNestedManyWithoutDestinationInput
    routesFrom?: RouteUncheckedCreateNestedManyWithoutOriginInput
    routesTo?: RouteUncheckedCreateNestedManyWithoutDestinationInput
    tripLineStops?: TripLineStopUncheckedCreateNestedManyWithoutDestinationInput
  }

  export type DestinationCreateOrConnectWithoutArmadaInput = {
    where: DestinationWhereUniqueInput
    create: XOR<DestinationCreateWithoutArmadaInput, DestinationUncheckedCreateWithoutArmadaInput>
  }

  export type BusCreateWithoutArmadaInput = {
    name: string
    nopol: string
    seats: number
    createdAt?: Date | string
    updatedAt?: Date | string
    status?: string
    transportGroup?: TransportGroupCreateNestedOneWithoutBusesInput
    destination: DestinationCreateNestedOneWithoutBusesInput
    registrants?: RegistrantCreateNestedManyWithoutBusInput
    routes?: RouteCreateNestedManyWithoutBusInput
  }

  export type BusUncheckedCreateWithoutArmadaInput = {
    id?: number
    name: string
    nopol: string
    seats: number
    destinationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    transportGroupId?: number | null
    status?: string
    registrants?: RegistrantUncheckedCreateNestedManyWithoutBusInput
    routes?: RouteUncheckedCreateNestedManyWithoutBusInput
  }

  export type BusCreateOrConnectWithoutArmadaInput = {
    where: BusWhereUniqueInput
    create: XOR<BusCreateWithoutArmadaInput, BusUncheckedCreateWithoutArmadaInput>
  }

  export type BusCreateManyArmadaInputEnvelope = {
    data: BusCreateManyArmadaInput | BusCreateManyArmadaInput[]
    skipDuplicates?: boolean
  }

  export type DestinationUpsertWithoutArmadaInput = {
    update: XOR<DestinationUpdateWithoutArmadaInput, DestinationUncheckedUpdateWithoutArmadaInput>
    create: XOR<DestinationCreateWithoutArmadaInput, DestinationUncheckedCreateWithoutArmadaInput>
    where?: DestinationWhereInput
  }

  export type DestinationUpdateToOneWithWhereWithoutArmadaInput = {
    where?: DestinationWhereInput
    data: XOR<DestinationUpdateWithoutArmadaInput, DestinationUncheckedUpdateWithoutArmadaInput>
  }

  export type DestinationUpdateWithoutArmadaInput = {
    name?: StringFieldUpdateOperationsInput | string
    city?: NullableStringFieldUpdateOperationsInput | string | null
    region?: NullableStringFieldUpdateOperationsInput | string | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    event?: EventUpdateOneRequiredWithoutDestinationsNestedInput
    buses?: BusUpdateManyWithoutDestinationNestedInput
    routesFrom?: RouteUpdateManyWithoutOriginNestedInput
    routesTo?: RouteUpdateManyWithoutDestinationNestedInput
    tripLineStops?: TripLineStopUpdateManyWithoutDestinationNestedInput
  }

  export type DestinationUncheckedUpdateWithoutArmadaInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    city?: NullableStringFieldUpdateOperationsInput | string | null
    region?: NullableStringFieldUpdateOperationsInput | string | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    eventId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    buses?: BusUncheckedUpdateManyWithoutDestinationNestedInput
    routesFrom?: RouteUncheckedUpdateManyWithoutOriginNestedInput
    routesTo?: RouteUncheckedUpdateManyWithoutDestinationNestedInput
    tripLineStops?: TripLineStopUncheckedUpdateManyWithoutDestinationNestedInput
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

  export type RouteCreateWithoutTransportGroupInput = {
    capacityTotal?: number
    capacityUsed?: number
    quota?: number
    price?: Decimal | DecimalJsLike | number | string
    duration?: number | null
    departureDate?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    event?: EventCreateNestedOneWithoutRoutesInput
    bus?: BusCreateNestedOneWithoutRoutesInput
    origin: DestinationCreateNestedOneWithoutRoutesFromInput
    destination: DestinationCreateNestedOneWithoutRoutesToInput
    segments?: BookingSegmentCreateNestedManyWithoutRouteInput
    tripLines?: RouteTripLineCreateNestedManyWithoutRouteInput
  }

  export type RouteUncheckedCreateWithoutTransportGroupInput = {
    id?: number
    eventId?: number
    originId: number
    destinationId: number
    capacityTotal?: number
    capacityUsed?: number
    quota?: number
    busId?: number | null
    price?: Decimal | DecimalJsLike | number | string
    duration?: number | null
    departureDate?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    segments?: BookingSegmentUncheckedCreateNestedManyWithoutRouteInput
    tripLines?: RouteTripLineUncheckedCreateNestedManyWithoutRouteInput
  }

  export type RouteCreateOrConnectWithoutTransportGroupInput = {
    where: RouteWhereUniqueInput
    create: XOR<RouteCreateWithoutTransportGroupInput, RouteUncheckedCreateWithoutTransportGroupInput>
  }

  export type RouteCreateManyTransportGroupInputEnvelope = {
    data: RouteCreateManyTransportGroupInput | RouteCreateManyTransportGroupInput[]
    skipDuplicates?: boolean
  }

  export type BusCreateWithoutTransportGroupInput = {
    name: string
    nopol: string
    seats: number
    createdAt?: Date | string
    updatedAt?: Date | string
    status?: string
    Armada?: ArmadaCreateNestedOneWithoutBusInput
    destination: DestinationCreateNestedOneWithoutBusesInput
    registrants?: RegistrantCreateNestedManyWithoutBusInput
    routes?: RouteCreateNestedManyWithoutBusInput
  }

  export type BusUncheckedCreateWithoutTransportGroupInput = {
    id?: number
    name: string
    nopol: string
    seats: number
    destinationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    armadaId?: number | null
    status?: string
    registrants?: RegistrantUncheckedCreateNestedManyWithoutBusInput
    routes?: RouteUncheckedCreateNestedManyWithoutBusInput
  }

  export type BusCreateOrConnectWithoutTransportGroupInput = {
    where: BusWhereUniqueInput
    create: XOR<BusCreateWithoutTransportGroupInput, BusUncheckedCreateWithoutTransportGroupInput>
  }

  export type BusCreateManyTransportGroupInputEnvelope = {
    data: BusCreateManyTransportGroupInput | BusCreateManyTransportGroupInput[]
    skipDuplicates?: boolean
  }

  export type RouteUpsertWithWhereUniqueWithoutTransportGroupInput = {
    where: RouteWhereUniqueInput
    update: XOR<RouteUpdateWithoutTransportGroupInput, RouteUncheckedUpdateWithoutTransportGroupInput>
    create: XOR<RouteCreateWithoutTransportGroupInput, RouteUncheckedCreateWithoutTransportGroupInput>
  }

  export type RouteUpdateWithWhereUniqueWithoutTransportGroupInput = {
    where: RouteWhereUniqueInput
    data: XOR<RouteUpdateWithoutTransportGroupInput, RouteUncheckedUpdateWithoutTransportGroupInput>
  }

  export type RouteUpdateManyWithWhereWithoutTransportGroupInput = {
    where: RouteScalarWhereInput
    data: XOR<RouteUpdateManyMutationInput, RouteUncheckedUpdateManyWithoutTransportGroupInput>
  }

  export type BusUpsertWithWhereUniqueWithoutTransportGroupInput = {
    where: BusWhereUniqueInput
    update: XOR<BusUpdateWithoutTransportGroupInput, BusUncheckedUpdateWithoutTransportGroupInput>
    create: XOR<BusCreateWithoutTransportGroupInput, BusUncheckedCreateWithoutTransportGroupInput>
  }

  export type BusUpdateWithWhereUniqueWithoutTransportGroupInput = {
    where: BusWhereUniqueInput
    data: XOR<BusUpdateWithoutTransportGroupInput, BusUncheckedUpdateWithoutTransportGroupInput>
  }

  export type BusUpdateManyWithWhereWithoutTransportGroupInput = {
    where: BusScalarWhereInput
    data: XOR<BusUpdateManyMutationInput, BusUncheckedUpdateManyWithoutTransportGroupInput>
  }

  export type EventCreateWithoutRoutesInput = {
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
    tripLines?: TripLineCreateNestedManyWithoutEventInput
  }

  export type EventUncheckedCreateWithoutRoutesInput = {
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
    tripLines?: TripLineUncheckedCreateNestedManyWithoutEventInput
  }

  export type EventCreateOrConnectWithoutRoutesInput = {
    where: EventWhereUniqueInput
    create: XOR<EventCreateWithoutRoutesInput, EventUncheckedCreateWithoutRoutesInput>
  }

  export type TransportGroupCreateWithoutRoutesInput = {
    name: string
    type: string
    createdAt?: Date | string
    updatedAt?: Date | string
    buses?: BusCreateNestedManyWithoutTransportGroupInput
  }

  export type TransportGroupUncheckedCreateWithoutRoutesInput = {
    id?: number
    name: string
    type: string
    createdAt?: Date | string
    updatedAt?: Date | string
    buses?: BusUncheckedCreateNestedManyWithoutTransportGroupInput
  }

  export type TransportGroupCreateOrConnectWithoutRoutesInput = {
    where: TransportGroupWhereUniqueInput
    create: XOR<TransportGroupCreateWithoutRoutesInput, TransportGroupUncheckedCreateWithoutRoutesInput>
  }

  export type BusCreateWithoutRoutesInput = {
    name: string
    nopol: string
    seats: number
    createdAt?: Date | string
    updatedAt?: Date | string
    status?: string
    Armada?: ArmadaCreateNestedOneWithoutBusInput
    transportGroup?: TransportGroupCreateNestedOneWithoutBusesInput
    destination: DestinationCreateNestedOneWithoutBusesInput
    registrants?: RegistrantCreateNestedManyWithoutBusInput
  }

  export type BusUncheckedCreateWithoutRoutesInput = {
    id?: number
    name: string
    nopol: string
    seats: number
    destinationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    armadaId?: number | null
    transportGroupId?: number | null
    status?: string
    registrants?: RegistrantUncheckedCreateNestedManyWithoutBusInput
  }

  export type BusCreateOrConnectWithoutRoutesInput = {
    where: BusWhereUniqueInput
    create: XOR<BusCreateWithoutRoutesInput, BusUncheckedCreateWithoutRoutesInput>
  }

  export type DestinationCreateWithoutRoutesFromInput = {
    name: string
    city?: string | null
    region?: string | null
    code?: string | null
    quota: number
    isOpen?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    event: EventCreateNestedOneWithoutDestinationsInput
    Armada?: ArmadaCreateNestedManyWithoutDestinationInput
    buses?: BusCreateNestedManyWithoutDestinationInput
    routesTo?: RouteCreateNestedManyWithoutDestinationInput
    tripLineStops?: TripLineStopCreateNestedManyWithoutDestinationInput
  }

  export type DestinationUncheckedCreateWithoutRoutesFromInput = {
    id?: number
    name: string
    city?: string | null
    region?: string | null
    code?: string | null
    quota: number
    isOpen?: boolean
    eventId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    Armada?: ArmadaUncheckedCreateNestedManyWithoutDestinationInput
    buses?: BusUncheckedCreateNestedManyWithoutDestinationInput
    routesTo?: RouteUncheckedCreateNestedManyWithoutDestinationInput
    tripLineStops?: TripLineStopUncheckedCreateNestedManyWithoutDestinationInput
  }

  export type DestinationCreateOrConnectWithoutRoutesFromInput = {
    where: DestinationWhereUniqueInput
    create: XOR<DestinationCreateWithoutRoutesFromInput, DestinationUncheckedCreateWithoutRoutesFromInput>
  }

  export type DestinationCreateWithoutRoutesToInput = {
    name: string
    city?: string | null
    region?: string | null
    code?: string | null
    quota: number
    isOpen?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    event: EventCreateNestedOneWithoutDestinationsInput
    Armada?: ArmadaCreateNestedManyWithoutDestinationInput
    buses?: BusCreateNestedManyWithoutDestinationInput
    routesFrom?: RouteCreateNestedManyWithoutOriginInput
    tripLineStops?: TripLineStopCreateNestedManyWithoutDestinationInput
  }

  export type DestinationUncheckedCreateWithoutRoutesToInput = {
    id?: number
    name: string
    city?: string | null
    region?: string | null
    code?: string | null
    quota: number
    isOpen?: boolean
    eventId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    Armada?: ArmadaUncheckedCreateNestedManyWithoutDestinationInput
    buses?: BusUncheckedCreateNestedManyWithoutDestinationInput
    routesFrom?: RouteUncheckedCreateNestedManyWithoutOriginInput
    tripLineStops?: TripLineStopUncheckedCreateNestedManyWithoutDestinationInput
  }

  export type DestinationCreateOrConnectWithoutRoutesToInput = {
    where: DestinationWhereUniqueInput
    create: XOR<DestinationCreateWithoutRoutesToInput, DestinationUncheckedCreateWithoutRoutesToInput>
  }

  export type BookingSegmentCreateWithoutRouteInput = {
    id?: string
    sequence: number
    registrant: RegistrantCreateNestedOneWithoutSegmentsInput
  }

  export type BookingSegmentUncheckedCreateWithoutRouteInput = {
    id?: string
    registrantId: string
    sequence: number
  }

  export type BookingSegmentCreateOrConnectWithoutRouteInput = {
    where: BookingSegmentWhereUniqueInput
    create: XOR<BookingSegmentCreateWithoutRouteInput, BookingSegmentUncheckedCreateWithoutRouteInput>
  }

  export type BookingSegmentCreateManyRouteInputEnvelope = {
    data: BookingSegmentCreateManyRouteInput | BookingSegmentCreateManyRouteInput[]
    skipDuplicates?: boolean
  }

  export type RouteTripLineCreateWithoutRouteInput = {
    tripLine: TripLineCreateNestedOneWithoutRoutesInput
  }

  export type RouteTripLineUncheckedCreateWithoutRouteInput = {
    id?: number
    tripLineId: number
  }

  export type RouteTripLineCreateOrConnectWithoutRouteInput = {
    where: RouteTripLineWhereUniqueInput
    create: XOR<RouteTripLineCreateWithoutRouteInput, RouteTripLineUncheckedCreateWithoutRouteInput>
  }

  export type RouteTripLineCreateManyRouteInputEnvelope = {
    data: RouteTripLineCreateManyRouteInput | RouteTripLineCreateManyRouteInput[]
    skipDuplicates?: boolean
  }

  export type EventUpsertWithoutRoutesInput = {
    update: XOR<EventUpdateWithoutRoutesInput, EventUncheckedUpdateWithoutRoutesInput>
    create: XOR<EventCreateWithoutRoutesInput, EventUncheckedCreateWithoutRoutesInput>
    where?: EventWhereInput
  }

  export type EventUpdateToOneWithWhereWithoutRoutesInput = {
    where?: EventWhereInput
    data: XOR<EventUpdateWithoutRoutesInput, EventUncheckedUpdateWithoutRoutesInput>
  }

  export type EventUpdateWithoutRoutesInput = {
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
    tripLines?: TripLineUpdateManyWithoutEventNestedInput
  }

  export type EventUncheckedUpdateWithoutRoutesInput = {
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
    tripLines?: TripLineUncheckedUpdateManyWithoutEventNestedInput
  }

  export type TransportGroupUpsertWithoutRoutesInput = {
    update: XOR<TransportGroupUpdateWithoutRoutesInput, TransportGroupUncheckedUpdateWithoutRoutesInput>
    create: XOR<TransportGroupCreateWithoutRoutesInput, TransportGroupUncheckedCreateWithoutRoutesInput>
    where?: TransportGroupWhereInput
  }

  export type TransportGroupUpdateToOneWithWhereWithoutRoutesInput = {
    where?: TransportGroupWhereInput
    data: XOR<TransportGroupUpdateWithoutRoutesInput, TransportGroupUncheckedUpdateWithoutRoutesInput>
  }

  export type TransportGroupUpdateWithoutRoutesInput = {
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    buses?: BusUpdateManyWithoutTransportGroupNestedInput
  }

  export type TransportGroupUncheckedUpdateWithoutRoutesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    buses?: BusUncheckedUpdateManyWithoutTransportGroupNestedInput
  }

  export type BusUpsertWithoutRoutesInput = {
    update: XOR<BusUpdateWithoutRoutesInput, BusUncheckedUpdateWithoutRoutesInput>
    create: XOR<BusCreateWithoutRoutesInput, BusUncheckedCreateWithoutRoutesInput>
    where?: BusWhereInput
  }

  export type BusUpdateToOneWithWhereWithoutRoutesInput = {
    where?: BusWhereInput
    data: XOR<BusUpdateWithoutRoutesInput, BusUncheckedUpdateWithoutRoutesInput>
  }

  export type BusUpdateWithoutRoutesInput = {
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    Armada?: ArmadaUpdateOneWithoutBusNestedInput
    transportGroup?: TransportGroupUpdateOneWithoutBusesNestedInput
    destination?: DestinationUpdateOneRequiredWithoutBusesNestedInput
    registrants?: RegistrantUpdateManyWithoutBusNestedInput
  }

  export type BusUncheckedUpdateWithoutRoutesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    armadaId?: NullableIntFieldUpdateOperationsInput | number | null
    transportGroupId?: NullableIntFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    registrants?: RegistrantUncheckedUpdateManyWithoutBusNestedInput
  }

  export type DestinationUpsertWithoutRoutesFromInput = {
    update: XOR<DestinationUpdateWithoutRoutesFromInput, DestinationUncheckedUpdateWithoutRoutesFromInput>
    create: XOR<DestinationCreateWithoutRoutesFromInput, DestinationUncheckedCreateWithoutRoutesFromInput>
    where?: DestinationWhereInput
  }

  export type DestinationUpdateToOneWithWhereWithoutRoutesFromInput = {
    where?: DestinationWhereInput
    data: XOR<DestinationUpdateWithoutRoutesFromInput, DestinationUncheckedUpdateWithoutRoutesFromInput>
  }

  export type DestinationUpdateWithoutRoutesFromInput = {
    name?: StringFieldUpdateOperationsInput | string
    city?: NullableStringFieldUpdateOperationsInput | string | null
    region?: NullableStringFieldUpdateOperationsInput | string | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    event?: EventUpdateOneRequiredWithoutDestinationsNestedInput
    Armada?: ArmadaUpdateManyWithoutDestinationNestedInput
    buses?: BusUpdateManyWithoutDestinationNestedInput
    routesTo?: RouteUpdateManyWithoutDestinationNestedInput
    tripLineStops?: TripLineStopUpdateManyWithoutDestinationNestedInput
  }

  export type DestinationUncheckedUpdateWithoutRoutesFromInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    city?: NullableStringFieldUpdateOperationsInput | string | null
    region?: NullableStringFieldUpdateOperationsInput | string | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    eventId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Armada?: ArmadaUncheckedUpdateManyWithoutDestinationNestedInput
    buses?: BusUncheckedUpdateManyWithoutDestinationNestedInput
    routesTo?: RouteUncheckedUpdateManyWithoutDestinationNestedInput
    tripLineStops?: TripLineStopUncheckedUpdateManyWithoutDestinationNestedInput
  }

  export type DestinationUpsertWithoutRoutesToInput = {
    update: XOR<DestinationUpdateWithoutRoutesToInput, DestinationUncheckedUpdateWithoutRoutesToInput>
    create: XOR<DestinationCreateWithoutRoutesToInput, DestinationUncheckedCreateWithoutRoutesToInput>
    where?: DestinationWhereInput
  }

  export type DestinationUpdateToOneWithWhereWithoutRoutesToInput = {
    where?: DestinationWhereInput
    data: XOR<DestinationUpdateWithoutRoutesToInput, DestinationUncheckedUpdateWithoutRoutesToInput>
  }

  export type DestinationUpdateWithoutRoutesToInput = {
    name?: StringFieldUpdateOperationsInput | string
    city?: NullableStringFieldUpdateOperationsInput | string | null
    region?: NullableStringFieldUpdateOperationsInput | string | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    event?: EventUpdateOneRequiredWithoutDestinationsNestedInput
    Armada?: ArmadaUpdateManyWithoutDestinationNestedInput
    buses?: BusUpdateManyWithoutDestinationNestedInput
    routesFrom?: RouteUpdateManyWithoutOriginNestedInput
    tripLineStops?: TripLineStopUpdateManyWithoutDestinationNestedInput
  }

  export type DestinationUncheckedUpdateWithoutRoutesToInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    city?: NullableStringFieldUpdateOperationsInput | string | null
    region?: NullableStringFieldUpdateOperationsInput | string | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    eventId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Armada?: ArmadaUncheckedUpdateManyWithoutDestinationNestedInput
    buses?: BusUncheckedUpdateManyWithoutDestinationNestedInput
    routesFrom?: RouteUncheckedUpdateManyWithoutOriginNestedInput
    tripLineStops?: TripLineStopUncheckedUpdateManyWithoutDestinationNestedInput
  }

  export type BookingSegmentUpsertWithWhereUniqueWithoutRouteInput = {
    where: BookingSegmentWhereUniqueInput
    update: XOR<BookingSegmentUpdateWithoutRouteInput, BookingSegmentUncheckedUpdateWithoutRouteInput>
    create: XOR<BookingSegmentCreateWithoutRouteInput, BookingSegmentUncheckedCreateWithoutRouteInput>
  }

  export type BookingSegmentUpdateWithWhereUniqueWithoutRouteInput = {
    where: BookingSegmentWhereUniqueInput
    data: XOR<BookingSegmentUpdateWithoutRouteInput, BookingSegmentUncheckedUpdateWithoutRouteInput>
  }

  export type BookingSegmentUpdateManyWithWhereWithoutRouteInput = {
    where: BookingSegmentScalarWhereInput
    data: XOR<BookingSegmentUpdateManyMutationInput, BookingSegmentUncheckedUpdateManyWithoutRouteInput>
  }

  export type BookingSegmentScalarWhereInput = {
    AND?: BookingSegmentScalarWhereInput | BookingSegmentScalarWhereInput[]
    OR?: BookingSegmentScalarWhereInput[]
    NOT?: BookingSegmentScalarWhereInput | BookingSegmentScalarWhereInput[]
    id?: StringFilter<"BookingSegment"> | string
    registrantId?: StringFilter<"BookingSegment"> | string
    routeId?: IntFilter<"BookingSegment"> | number
    sequence?: IntFilter<"BookingSegment"> | number
  }

  export type RouteTripLineUpsertWithWhereUniqueWithoutRouteInput = {
    where: RouteTripLineWhereUniqueInput
    update: XOR<RouteTripLineUpdateWithoutRouteInput, RouteTripLineUncheckedUpdateWithoutRouteInput>
    create: XOR<RouteTripLineCreateWithoutRouteInput, RouteTripLineUncheckedCreateWithoutRouteInput>
  }

  export type RouteTripLineUpdateWithWhereUniqueWithoutRouteInput = {
    where: RouteTripLineWhereUniqueInput
    data: XOR<RouteTripLineUpdateWithoutRouteInput, RouteTripLineUncheckedUpdateWithoutRouteInput>
  }

  export type RouteTripLineUpdateManyWithWhereWithoutRouteInput = {
    where: RouteTripLineScalarWhereInput
    data: XOR<RouteTripLineUpdateManyMutationInput, RouteTripLineUncheckedUpdateManyWithoutRouteInput>
  }

  export type RouteTripLineScalarWhereInput = {
    AND?: RouteTripLineScalarWhereInput | RouteTripLineScalarWhereInput[]
    OR?: RouteTripLineScalarWhereInput[]
    NOT?: RouteTripLineScalarWhereInput | RouteTripLineScalarWhereInput[]
    id?: IntFilter<"RouteTripLine"> | number
    routeId?: IntFilter<"RouteTripLine"> | number
    tripLineId?: IntFilter<"RouteTripLine"> | number
  }

  export type BusCreateWithoutRegistrantsInput = {
    name: string
    nopol: string
    seats: number
    createdAt?: Date | string
    updatedAt?: Date | string
    status?: string
    Armada?: ArmadaCreateNestedOneWithoutBusInput
    transportGroup?: TransportGroupCreateNestedOneWithoutBusesInput
    destination: DestinationCreateNestedOneWithoutBusesInput
    routes?: RouteCreateNestedManyWithoutBusInput
  }

  export type BusUncheckedCreateWithoutRegistrantsInput = {
    id?: number
    name: string
    nopol: string
    seats: number
    destinationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    armadaId?: number | null
    transportGroupId?: number | null
    status?: string
    routes?: RouteUncheckedCreateNestedManyWithoutBusInput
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
    routes?: RouteCreateNestedManyWithoutEventInput
    tripLines?: TripLineCreateNestedManyWithoutEventInput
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
    routes?: RouteUncheckedCreateNestedManyWithoutEventInput
    tripLines?: TripLineUncheckedCreateNestedManyWithoutEventInput
  }

  export type EventCreateOrConnectWithoutRegistrantsInput = {
    where: EventWhereUniqueInput
    create: XOR<EventCreateWithoutRegistrantsInput, EventUncheckedCreateWithoutRegistrantsInput>
  }

  export type BookingSegmentCreateWithoutRegistrantInput = {
    id?: string
    sequence: number
    route: RouteCreateNestedOneWithoutSegmentsInput
  }

  export type BookingSegmentUncheckedCreateWithoutRegistrantInput = {
    id?: string
    routeId: number
    sequence: number
  }

  export type BookingSegmentCreateOrConnectWithoutRegistrantInput = {
    where: BookingSegmentWhereUniqueInput
    create: XOR<BookingSegmentCreateWithoutRegistrantInput, BookingSegmentUncheckedCreateWithoutRegistrantInput>
  }

  export type BookingSegmentCreateManyRegistrantInputEnvelope = {
    data: BookingSegmentCreateManyRegistrantInput | BookingSegmentCreateManyRegistrantInput[]
    skipDuplicates?: boolean
  }

  export type WaitingListCreateWithoutRegistrantInput = {
    id?: string
    originId: number
    destinationId: number
    eventId: number
    requiredRouteIds?: WaitingListCreaterequiredRouteIdsInput | number[]
    status?: string
    createdAt?: Date | string
  }

  export type WaitingListUncheckedCreateWithoutRegistrantInput = {
    id?: string
    originId: number
    destinationId: number
    eventId: number
    requiredRouteIds?: WaitingListCreaterequiredRouteIdsInput | number[]
    status?: string
    createdAt?: Date | string
  }

  export type WaitingListCreateOrConnectWithoutRegistrantInput = {
    where: WaitingListWhereUniqueInput
    create: XOR<WaitingListCreateWithoutRegistrantInput, WaitingListUncheckedCreateWithoutRegistrantInput>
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
    Armada?: ArmadaUpdateOneWithoutBusNestedInput
    transportGroup?: TransportGroupUpdateOneWithoutBusesNestedInput
    destination?: DestinationUpdateOneRequiredWithoutBusesNestedInput
    routes?: RouteUpdateManyWithoutBusNestedInput
  }

  export type BusUncheckedUpdateWithoutRegistrantsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    armadaId?: NullableIntFieldUpdateOperationsInput | number | null
    transportGroupId?: NullableIntFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    routes?: RouteUncheckedUpdateManyWithoutBusNestedInput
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
    routes?: RouteUpdateManyWithoutEventNestedInput
    tripLines?: TripLineUpdateManyWithoutEventNestedInput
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
    routes?: RouteUncheckedUpdateManyWithoutEventNestedInput
    tripLines?: TripLineUncheckedUpdateManyWithoutEventNestedInput
  }

  export type BookingSegmentUpsertWithWhereUniqueWithoutRegistrantInput = {
    where: BookingSegmentWhereUniqueInput
    update: XOR<BookingSegmentUpdateWithoutRegistrantInput, BookingSegmentUncheckedUpdateWithoutRegistrantInput>
    create: XOR<BookingSegmentCreateWithoutRegistrantInput, BookingSegmentUncheckedCreateWithoutRegistrantInput>
  }

  export type BookingSegmentUpdateWithWhereUniqueWithoutRegistrantInput = {
    where: BookingSegmentWhereUniqueInput
    data: XOR<BookingSegmentUpdateWithoutRegistrantInput, BookingSegmentUncheckedUpdateWithoutRegistrantInput>
  }

  export type BookingSegmentUpdateManyWithWhereWithoutRegistrantInput = {
    where: BookingSegmentScalarWhereInput
    data: XOR<BookingSegmentUpdateManyMutationInput, BookingSegmentUncheckedUpdateManyWithoutRegistrantInput>
  }

  export type WaitingListUpsertWithoutRegistrantInput = {
    update: XOR<WaitingListUpdateWithoutRegistrantInput, WaitingListUncheckedUpdateWithoutRegistrantInput>
    create: XOR<WaitingListCreateWithoutRegistrantInput, WaitingListUncheckedCreateWithoutRegistrantInput>
    where?: WaitingListWhereInput
  }

  export type WaitingListUpdateToOneWithWhereWithoutRegistrantInput = {
    where?: WaitingListWhereInput
    data: XOR<WaitingListUpdateWithoutRegistrantInput, WaitingListUncheckedUpdateWithoutRegistrantInput>
  }

  export type WaitingListUpdateWithoutRegistrantInput = {
    id?: StringFieldUpdateOperationsInput | string
    originId?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    eventId?: IntFieldUpdateOperationsInput | number
    requiredRouteIds?: WaitingListUpdaterequiredRouteIdsInput | number[]
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaitingListUncheckedUpdateWithoutRegistrantInput = {
    id?: StringFieldUpdateOperationsInput | string
    originId?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    eventId?: IntFieldUpdateOperationsInput | number
    requiredRouteIds?: WaitingListUpdaterequiredRouteIdsInput | number[]
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RegistrantCreateWithoutSegmentsInput = {
    id?: string
    nik: string
    nama: string
    phone: string
    email?: string | null
    asal?: string | null
    tujuan: string
    status?: string
    bookingType?: $Enums.BookingType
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
    waitingListEntry?: WaitingListCreateNestedOneWithoutRegistrantInput
  }

  export type RegistrantUncheckedCreateWithoutSegmentsInput = {
    id?: string
    nik: string
    eventId?: number
    nama: string
    phone: string
    email?: string | null
    asal?: string | null
    tujuan: string
    status?: string
    bookingType?: $Enums.BookingType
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
    waitingListEntry?: WaitingListUncheckedCreateNestedOneWithoutRegistrantInput
  }

  export type RegistrantCreateOrConnectWithoutSegmentsInput = {
    where: RegistrantWhereUniqueInput
    create: XOR<RegistrantCreateWithoutSegmentsInput, RegistrantUncheckedCreateWithoutSegmentsInput>
  }

  export type RouteCreateWithoutSegmentsInput = {
    capacityTotal?: number
    capacityUsed?: number
    quota?: number
    price?: Decimal | DecimalJsLike | number | string
    duration?: number | null
    departureDate?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    event?: EventCreateNestedOneWithoutRoutesInput
    transportGroup?: TransportGroupCreateNestedOneWithoutRoutesInput
    bus?: BusCreateNestedOneWithoutRoutesInput
    origin: DestinationCreateNestedOneWithoutRoutesFromInput
    destination: DestinationCreateNestedOneWithoutRoutesToInput
    tripLines?: RouteTripLineCreateNestedManyWithoutRouteInput
  }

  export type RouteUncheckedCreateWithoutSegmentsInput = {
    id?: number
    eventId?: number
    originId: number
    destinationId: number
    transportGroupId?: number
    capacityTotal?: number
    capacityUsed?: number
    quota?: number
    busId?: number | null
    price?: Decimal | DecimalJsLike | number | string
    duration?: number | null
    departureDate?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    tripLines?: RouteTripLineUncheckedCreateNestedManyWithoutRouteInput
  }

  export type RouteCreateOrConnectWithoutSegmentsInput = {
    where: RouteWhereUniqueInput
    create: XOR<RouteCreateWithoutSegmentsInput, RouteUncheckedCreateWithoutSegmentsInput>
  }

  export type RegistrantUpsertWithoutSegmentsInput = {
    update: XOR<RegistrantUpdateWithoutSegmentsInput, RegistrantUncheckedUpdateWithoutSegmentsInput>
    create: XOR<RegistrantCreateWithoutSegmentsInput, RegistrantUncheckedCreateWithoutSegmentsInput>
    where?: RegistrantWhereInput
  }

  export type RegistrantUpdateToOneWithWhereWithoutSegmentsInput = {
    where?: RegistrantWhereInput
    data: XOR<RegistrantUpdateWithoutSegmentsInput, RegistrantUncheckedUpdateWithoutSegmentsInput>
  }

  export type RegistrantUpdateWithoutSegmentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    nik?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    asal?: NullableStringFieldUpdateOperationsInput | string | null
    tujuan?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    bookingType?: EnumBookingTypeFieldUpdateOperationsInput | $Enums.BookingType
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
    waitingListEntry?: WaitingListUpdateOneWithoutRegistrantNestedInput
  }

  export type RegistrantUncheckedUpdateWithoutSegmentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    nik?: StringFieldUpdateOperationsInput | string
    eventId?: IntFieldUpdateOperationsInput | number
    nama?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    asal?: NullableStringFieldUpdateOperationsInput | string | null
    tujuan?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    bookingType?: EnumBookingTypeFieldUpdateOperationsInput | $Enums.BookingType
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
    waitingListEntry?: WaitingListUncheckedUpdateOneWithoutRegistrantNestedInput
  }

  export type RouteUpsertWithoutSegmentsInput = {
    update: XOR<RouteUpdateWithoutSegmentsInput, RouteUncheckedUpdateWithoutSegmentsInput>
    create: XOR<RouteCreateWithoutSegmentsInput, RouteUncheckedCreateWithoutSegmentsInput>
    where?: RouteWhereInput
  }

  export type RouteUpdateToOneWithWhereWithoutSegmentsInput = {
    where?: RouteWhereInput
    data: XOR<RouteUpdateWithoutSegmentsInput, RouteUncheckedUpdateWithoutSegmentsInput>
  }

  export type RouteUpdateWithoutSegmentsInput = {
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    event?: EventUpdateOneRequiredWithoutRoutesNestedInput
    transportGroup?: TransportGroupUpdateOneRequiredWithoutRoutesNestedInput
    bus?: BusUpdateOneWithoutRoutesNestedInput
    origin?: DestinationUpdateOneRequiredWithoutRoutesFromNestedInput
    destination?: DestinationUpdateOneRequiredWithoutRoutesToNestedInput
    tripLines?: RouteTripLineUpdateManyWithoutRouteNestedInput
  }

  export type RouteUncheckedUpdateWithoutSegmentsInput = {
    id?: IntFieldUpdateOperationsInput | number
    eventId?: IntFieldUpdateOperationsInput | number
    originId?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    transportGroupId?: IntFieldUpdateOperationsInput | number
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    busId?: NullableIntFieldUpdateOperationsInput | number | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tripLines?: RouteTripLineUncheckedUpdateManyWithoutRouteNestedInput
  }

  export type RegistrantCreateWithoutWaitingListEntryInput = {
    id?: string
    nik: string
    nama: string
    phone: string
    email?: string | null
    asal?: string | null
    tujuan: string
    status?: string
    bookingType?: $Enums.BookingType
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
    segments?: BookingSegmentCreateNestedManyWithoutRegistrantInput
  }

  export type RegistrantUncheckedCreateWithoutWaitingListEntryInput = {
    id?: string
    nik: string
    eventId?: number
    nama: string
    phone: string
    email?: string | null
    asal?: string | null
    tujuan: string
    status?: string
    bookingType?: $Enums.BookingType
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
    segments?: BookingSegmentUncheckedCreateNestedManyWithoutRegistrantInput
  }

  export type RegistrantCreateOrConnectWithoutWaitingListEntryInput = {
    where: RegistrantWhereUniqueInput
    create: XOR<RegistrantCreateWithoutWaitingListEntryInput, RegistrantUncheckedCreateWithoutWaitingListEntryInput>
  }

  export type RegistrantUpsertWithoutWaitingListEntryInput = {
    update: XOR<RegistrantUpdateWithoutWaitingListEntryInput, RegistrantUncheckedUpdateWithoutWaitingListEntryInput>
    create: XOR<RegistrantCreateWithoutWaitingListEntryInput, RegistrantUncheckedCreateWithoutWaitingListEntryInput>
    where?: RegistrantWhereInput
  }

  export type RegistrantUpdateToOneWithWhereWithoutWaitingListEntryInput = {
    where?: RegistrantWhereInput
    data: XOR<RegistrantUpdateWithoutWaitingListEntryInput, RegistrantUncheckedUpdateWithoutWaitingListEntryInput>
  }

  export type RegistrantUpdateWithoutWaitingListEntryInput = {
    id?: StringFieldUpdateOperationsInput | string
    nik?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    asal?: NullableStringFieldUpdateOperationsInput | string | null
    tujuan?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    bookingType?: EnumBookingTypeFieldUpdateOperationsInput | $Enums.BookingType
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
    segments?: BookingSegmentUpdateManyWithoutRegistrantNestedInput
  }

  export type RegistrantUncheckedUpdateWithoutWaitingListEntryInput = {
    id?: StringFieldUpdateOperationsInput | string
    nik?: StringFieldUpdateOperationsInput | string
    eventId?: IntFieldUpdateOperationsInput | number
    nama?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    asal?: NullableStringFieldUpdateOperationsInput | string | null
    tujuan?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    bookingType?: EnumBookingTypeFieldUpdateOperationsInput | $Enums.BookingType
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
    segments?: BookingSegmentUncheckedUpdateManyWithoutRegistrantNestedInput
  }

  export type EventCreateWithoutTripLinesInput = {
    name: string
    startDate: Date | string
    endDate: Date | string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    cancellationDeadline?: Date | string | null
    departureDate?: Date | string | null
    destinations?: DestinationCreateNestedManyWithoutEventInput
    routes?: RouteCreateNestedManyWithoutEventInput
    registrants?: RegistrantCreateNestedManyWithoutEventInput
  }

  export type EventUncheckedCreateWithoutTripLinesInput = {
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
    routes?: RouteUncheckedCreateNestedManyWithoutEventInput
    registrants?: RegistrantUncheckedCreateNestedManyWithoutEventInput
  }

  export type EventCreateOrConnectWithoutTripLinesInput = {
    where: EventWhereUniqueInput
    create: XOR<EventCreateWithoutTripLinesInput, EventUncheckedCreateWithoutTripLinesInput>
  }

  export type TripLineStopCreateWithoutTripLineInput = {
    stopOrder: number
    destination: DestinationCreateNestedOneWithoutTripLineStopsInput
  }

  export type TripLineStopUncheckedCreateWithoutTripLineInput = {
    id?: number
    destinationId: number
    stopOrder: number
  }

  export type TripLineStopCreateOrConnectWithoutTripLineInput = {
    where: TripLineStopWhereUniqueInput
    create: XOR<TripLineStopCreateWithoutTripLineInput, TripLineStopUncheckedCreateWithoutTripLineInput>
  }

  export type TripLineStopCreateManyTripLineInputEnvelope = {
    data: TripLineStopCreateManyTripLineInput | TripLineStopCreateManyTripLineInput[]
    skipDuplicates?: boolean
  }

  export type RouteTripLineCreateWithoutTripLineInput = {
    route: RouteCreateNestedOneWithoutTripLinesInput
  }

  export type RouteTripLineUncheckedCreateWithoutTripLineInput = {
    id?: number
    routeId: number
  }

  export type RouteTripLineCreateOrConnectWithoutTripLineInput = {
    where: RouteTripLineWhereUniqueInput
    create: XOR<RouteTripLineCreateWithoutTripLineInput, RouteTripLineUncheckedCreateWithoutTripLineInput>
  }

  export type RouteTripLineCreateManyTripLineInputEnvelope = {
    data: RouteTripLineCreateManyTripLineInput | RouteTripLineCreateManyTripLineInput[]
    skipDuplicates?: boolean
  }

  export type EventUpsertWithoutTripLinesInput = {
    update: XOR<EventUpdateWithoutTripLinesInput, EventUncheckedUpdateWithoutTripLinesInput>
    create: XOR<EventCreateWithoutTripLinesInput, EventUncheckedCreateWithoutTripLinesInput>
    where?: EventWhereInput
  }

  export type EventUpdateToOneWithWhereWithoutTripLinesInput = {
    where?: EventWhereInput
    data: XOR<EventUpdateWithoutTripLinesInput, EventUncheckedUpdateWithoutTripLinesInput>
  }

  export type EventUpdateWithoutTripLinesInput = {
    name?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cancellationDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    destinations?: DestinationUpdateManyWithoutEventNestedInput
    routes?: RouteUpdateManyWithoutEventNestedInput
    registrants?: RegistrantUpdateManyWithoutEventNestedInput
  }

  export type EventUncheckedUpdateWithoutTripLinesInput = {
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
    routes?: RouteUncheckedUpdateManyWithoutEventNestedInput
    registrants?: RegistrantUncheckedUpdateManyWithoutEventNestedInput
  }

  export type TripLineStopUpsertWithWhereUniqueWithoutTripLineInput = {
    where: TripLineStopWhereUniqueInput
    update: XOR<TripLineStopUpdateWithoutTripLineInput, TripLineStopUncheckedUpdateWithoutTripLineInput>
    create: XOR<TripLineStopCreateWithoutTripLineInput, TripLineStopUncheckedCreateWithoutTripLineInput>
  }

  export type TripLineStopUpdateWithWhereUniqueWithoutTripLineInput = {
    where: TripLineStopWhereUniqueInput
    data: XOR<TripLineStopUpdateWithoutTripLineInput, TripLineStopUncheckedUpdateWithoutTripLineInput>
  }

  export type TripLineStopUpdateManyWithWhereWithoutTripLineInput = {
    where: TripLineStopScalarWhereInput
    data: XOR<TripLineStopUpdateManyMutationInput, TripLineStopUncheckedUpdateManyWithoutTripLineInput>
  }

  export type RouteTripLineUpsertWithWhereUniqueWithoutTripLineInput = {
    where: RouteTripLineWhereUniqueInput
    update: XOR<RouteTripLineUpdateWithoutTripLineInput, RouteTripLineUncheckedUpdateWithoutTripLineInput>
    create: XOR<RouteTripLineCreateWithoutTripLineInput, RouteTripLineUncheckedCreateWithoutTripLineInput>
  }

  export type RouteTripLineUpdateWithWhereUniqueWithoutTripLineInput = {
    where: RouteTripLineWhereUniqueInput
    data: XOR<RouteTripLineUpdateWithoutTripLineInput, RouteTripLineUncheckedUpdateWithoutTripLineInput>
  }

  export type RouteTripLineUpdateManyWithWhereWithoutTripLineInput = {
    where: RouteTripLineScalarWhereInput
    data: XOR<RouteTripLineUpdateManyMutationInput, RouteTripLineUncheckedUpdateManyWithoutTripLineInput>
  }

  export type TripLineCreateWithoutStopsInput = {
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    event: EventCreateNestedOneWithoutTripLinesInput
    routes?: RouteTripLineCreateNestedManyWithoutTripLineInput
  }

  export type TripLineUncheckedCreateWithoutStopsInput = {
    id?: number
    name: string
    eventId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    routes?: RouteTripLineUncheckedCreateNestedManyWithoutTripLineInput
  }

  export type TripLineCreateOrConnectWithoutStopsInput = {
    where: TripLineWhereUniqueInput
    create: XOR<TripLineCreateWithoutStopsInput, TripLineUncheckedCreateWithoutStopsInput>
  }

  export type DestinationCreateWithoutTripLineStopsInput = {
    name: string
    city?: string | null
    region?: string | null
    code?: string | null
    quota: number
    isOpen?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    event: EventCreateNestedOneWithoutDestinationsInput
    Armada?: ArmadaCreateNestedManyWithoutDestinationInput
    buses?: BusCreateNestedManyWithoutDestinationInput
    routesFrom?: RouteCreateNestedManyWithoutOriginInput
    routesTo?: RouteCreateNestedManyWithoutDestinationInput
  }

  export type DestinationUncheckedCreateWithoutTripLineStopsInput = {
    id?: number
    name: string
    city?: string | null
    region?: string | null
    code?: string | null
    quota: number
    isOpen?: boolean
    eventId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    Armada?: ArmadaUncheckedCreateNestedManyWithoutDestinationInput
    buses?: BusUncheckedCreateNestedManyWithoutDestinationInput
    routesFrom?: RouteUncheckedCreateNestedManyWithoutOriginInput
    routesTo?: RouteUncheckedCreateNestedManyWithoutDestinationInput
  }

  export type DestinationCreateOrConnectWithoutTripLineStopsInput = {
    where: DestinationWhereUniqueInput
    create: XOR<DestinationCreateWithoutTripLineStopsInput, DestinationUncheckedCreateWithoutTripLineStopsInput>
  }

  export type TripLineUpsertWithoutStopsInput = {
    update: XOR<TripLineUpdateWithoutStopsInput, TripLineUncheckedUpdateWithoutStopsInput>
    create: XOR<TripLineCreateWithoutStopsInput, TripLineUncheckedCreateWithoutStopsInput>
    where?: TripLineWhereInput
  }

  export type TripLineUpdateToOneWithWhereWithoutStopsInput = {
    where?: TripLineWhereInput
    data: XOR<TripLineUpdateWithoutStopsInput, TripLineUncheckedUpdateWithoutStopsInput>
  }

  export type TripLineUpdateWithoutStopsInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    event?: EventUpdateOneRequiredWithoutTripLinesNestedInput
    routes?: RouteTripLineUpdateManyWithoutTripLineNestedInput
  }

  export type TripLineUncheckedUpdateWithoutStopsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    eventId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    routes?: RouteTripLineUncheckedUpdateManyWithoutTripLineNestedInput
  }

  export type DestinationUpsertWithoutTripLineStopsInput = {
    update: XOR<DestinationUpdateWithoutTripLineStopsInput, DestinationUncheckedUpdateWithoutTripLineStopsInput>
    create: XOR<DestinationCreateWithoutTripLineStopsInput, DestinationUncheckedCreateWithoutTripLineStopsInput>
    where?: DestinationWhereInput
  }

  export type DestinationUpdateToOneWithWhereWithoutTripLineStopsInput = {
    where?: DestinationWhereInput
    data: XOR<DestinationUpdateWithoutTripLineStopsInput, DestinationUncheckedUpdateWithoutTripLineStopsInput>
  }

  export type DestinationUpdateWithoutTripLineStopsInput = {
    name?: StringFieldUpdateOperationsInput | string
    city?: NullableStringFieldUpdateOperationsInput | string | null
    region?: NullableStringFieldUpdateOperationsInput | string | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    event?: EventUpdateOneRequiredWithoutDestinationsNestedInput
    Armada?: ArmadaUpdateManyWithoutDestinationNestedInput
    buses?: BusUpdateManyWithoutDestinationNestedInput
    routesFrom?: RouteUpdateManyWithoutOriginNestedInput
    routesTo?: RouteUpdateManyWithoutDestinationNestedInput
  }

  export type DestinationUncheckedUpdateWithoutTripLineStopsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    city?: NullableStringFieldUpdateOperationsInput | string | null
    region?: NullableStringFieldUpdateOperationsInput | string | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    eventId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Armada?: ArmadaUncheckedUpdateManyWithoutDestinationNestedInput
    buses?: BusUncheckedUpdateManyWithoutDestinationNestedInput
    routesFrom?: RouteUncheckedUpdateManyWithoutOriginNestedInput
    routesTo?: RouteUncheckedUpdateManyWithoutDestinationNestedInput
  }

  export type RouteCreateWithoutTripLinesInput = {
    capacityTotal?: number
    capacityUsed?: number
    quota?: number
    price?: Decimal | DecimalJsLike | number | string
    duration?: number | null
    departureDate?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    event?: EventCreateNestedOneWithoutRoutesInput
    transportGroup?: TransportGroupCreateNestedOneWithoutRoutesInput
    bus?: BusCreateNestedOneWithoutRoutesInput
    origin: DestinationCreateNestedOneWithoutRoutesFromInput
    destination: DestinationCreateNestedOneWithoutRoutesToInput
    segments?: BookingSegmentCreateNestedManyWithoutRouteInput
  }

  export type RouteUncheckedCreateWithoutTripLinesInput = {
    id?: number
    eventId?: number
    originId: number
    destinationId: number
    transportGroupId?: number
    capacityTotal?: number
    capacityUsed?: number
    quota?: number
    busId?: number | null
    price?: Decimal | DecimalJsLike | number | string
    duration?: number | null
    departureDate?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    segments?: BookingSegmentUncheckedCreateNestedManyWithoutRouteInput
  }

  export type RouteCreateOrConnectWithoutTripLinesInput = {
    where: RouteWhereUniqueInput
    create: XOR<RouteCreateWithoutTripLinesInput, RouteUncheckedCreateWithoutTripLinesInput>
  }

  export type TripLineCreateWithoutRoutesInput = {
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    event: EventCreateNestedOneWithoutTripLinesInput
    stops?: TripLineStopCreateNestedManyWithoutTripLineInput
  }

  export type TripLineUncheckedCreateWithoutRoutesInput = {
    id?: number
    name: string
    eventId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    stops?: TripLineStopUncheckedCreateNestedManyWithoutTripLineInput
  }

  export type TripLineCreateOrConnectWithoutRoutesInput = {
    where: TripLineWhereUniqueInput
    create: XOR<TripLineCreateWithoutRoutesInput, TripLineUncheckedCreateWithoutRoutesInput>
  }

  export type RouteUpsertWithoutTripLinesInput = {
    update: XOR<RouteUpdateWithoutTripLinesInput, RouteUncheckedUpdateWithoutTripLinesInput>
    create: XOR<RouteCreateWithoutTripLinesInput, RouteUncheckedCreateWithoutTripLinesInput>
    where?: RouteWhereInput
  }

  export type RouteUpdateToOneWithWhereWithoutTripLinesInput = {
    where?: RouteWhereInput
    data: XOR<RouteUpdateWithoutTripLinesInput, RouteUncheckedUpdateWithoutTripLinesInput>
  }

  export type RouteUpdateWithoutTripLinesInput = {
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    event?: EventUpdateOneRequiredWithoutRoutesNestedInput
    transportGroup?: TransportGroupUpdateOneRequiredWithoutRoutesNestedInput
    bus?: BusUpdateOneWithoutRoutesNestedInput
    origin?: DestinationUpdateOneRequiredWithoutRoutesFromNestedInput
    destination?: DestinationUpdateOneRequiredWithoutRoutesToNestedInput
    segments?: BookingSegmentUpdateManyWithoutRouteNestedInput
  }

  export type RouteUncheckedUpdateWithoutTripLinesInput = {
    id?: IntFieldUpdateOperationsInput | number
    eventId?: IntFieldUpdateOperationsInput | number
    originId?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    transportGroupId?: IntFieldUpdateOperationsInput | number
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    busId?: NullableIntFieldUpdateOperationsInput | number | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    segments?: BookingSegmentUncheckedUpdateManyWithoutRouteNestedInput
  }

  export type TripLineUpsertWithoutRoutesInput = {
    update: XOR<TripLineUpdateWithoutRoutesInput, TripLineUncheckedUpdateWithoutRoutesInput>
    create: XOR<TripLineCreateWithoutRoutesInput, TripLineUncheckedCreateWithoutRoutesInput>
    where?: TripLineWhereInput
  }

  export type TripLineUpdateToOneWithWhereWithoutRoutesInput = {
    where?: TripLineWhereInput
    data: XOR<TripLineUpdateWithoutRoutesInput, TripLineUncheckedUpdateWithoutRoutesInput>
  }

  export type TripLineUpdateWithoutRoutesInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    event?: EventUpdateOneRequiredWithoutTripLinesNestedInput
    stops?: TripLineStopUpdateManyWithoutTripLineNestedInput
  }

  export type TripLineUncheckedUpdateWithoutRoutesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    eventId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    stops?: TripLineStopUncheckedUpdateManyWithoutTripLineNestedInput
  }

  export type DestinationCreateManyEventInput = {
    id?: number
    name: string
    city?: string | null
    region?: string | null
    code?: string | null
    quota: number
    isOpen?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RouteCreateManyEventInput = {
    id?: number
    originId: number
    destinationId: number
    transportGroupId?: number
    capacityTotal?: number
    capacityUsed?: number
    quota?: number
    busId?: number | null
    price?: Decimal | DecimalJsLike | number | string
    duration?: number | null
    departureDate?: Date | string | null
    isActive?: boolean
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
    bookingType?: $Enums.BookingType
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

  export type TripLineCreateManyEventInput = {
    id?: number
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DestinationUpdateWithoutEventInput = {
    name?: StringFieldUpdateOperationsInput | string
    city?: NullableStringFieldUpdateOperationsInput | string | null
    region?: NullableStringFieldUpdateOperationsInput | string | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Armada?: ArmadaUpdateManyWithoutDestinationNestedInput
    buses?: BusUpdateManyWithoutDestinationNestedInput
    routesFrom?: RouteUpdateManyWithoutOriginNestedInput
    routesTo?: RouteUpdateManyWithoutDestinationNestedInput
    tripLineStops?: TripLineStopUpdateManyWithoutDestinationNestedInput
  }

  export type DestinationUncheckedUpdateWithoutEventInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    city?: NullableStringFieldUpdateOperationsInput | string | null
    region?: NullableStringFieldUpdateOperationsInput | string | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Armada?: ArmadaUncheckedUpdateManyWithoutDestinationNestedInput
    buses?: BusUncheckedUpdateManyWithoutDestinationNestedInput
    routesFrom?: RouteUncheckedUpdateManyWithoutOriginNestedInput
    routesTo?: RouteUncheckedUpdateManyWithoutDestinationNestedInput
    tripLineStops?: TripLineStopUncheckedUpdateManyWithoutDestinationNestedInput
  }

  export type DestinationUncheckedUpdateManyWithoutEventInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    city?: NullableStringFieldUpdateOperationsInput | string | null
    region?: NullableStringFieldUpdateOperationsInput | string | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    quota?: IntFieldUpdateOperationsInput | number
    isOpen?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RouteUpdateWithoutEventInput = {
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transportGroup?: TransportGroupUpdateOneRequiredWithoutRoutesNestedInput
    bus?: BusUpdateOneWithoutRoutesNestedInput
    origin?: DestinationUpdateOneRequiredWithoutRoutesFromNestedInput
    destination?: DestinationUpdateOneRequiredWithoutRoutesToNestedInput
    segments?: BookingSegmentUpdateManyWithoutRouteNestedInput
    tripLines?: RouteTripLineUpdateManyWithoutRouteNestedInput
  }

  export type RouteUncheckedUpdateWithoutEventInput = {
    id?: IntFieldUpdateOperationsInput | number
    originId?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    transportGroupId?: IntFieldUpdateOperationsInput | number
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    busId?: NullableIntFieldUpdateOperationsInput | number | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    segments?: BookingSegmentUncheckedUpdateManyWithoutRouteNestedInput
    tripLines?: RouteTripLineUncheckedUpdateManyWithoutRouteNestedInput
  }

  export type RouteUncheckedUpdateManyWithoutEventInput = {
    id?: IntFieldUpdateOperationsInput | number
    originId?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    transportGroupId?: IntFieldUpdateOperationsInput | number
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    busId?: NullableIntFieldUpdateOperationsInput | number | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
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
    bookingType?: EnumBookingTypeFieldUpdateOperationsInput | $Enums.BookingType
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
    segments?: BookingSegmentUpdateManyWithoutRegistrantNestedInput
    waitingListEntry?: WaitingListUpdateOneWithoutRegistrantNestedInput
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
    bookingType?: EnumBookingTypeFieldUpdateOperationsInput | $Enums.BookingType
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
    segments?: BookingSegmentUncheckedUpdateManyWithoutRegistrantNestedInput
    waitingListEntry?: WaitingListUncheckedUpdateOneWithoutRegistrantNestedInput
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
    bookingType?: EnumBookingTypeFieldUpdateOperationsInput | $Enums.BookingType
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

  export type TripLineUpdateWithoutEventInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    stops?: TripLineStopUpdateManyWithoutTripLineNestedInput
    routes?: RouteTripLineUpdateManyWithoutTripLineNestedInput
  }

  export type TripLineUncheckedUpdateWithoutEventInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    stops?: TripLineStopUncheckedUpdateManyWithoutTripLineNestedInput
    routes?: RouteTripLineUncheckedUpdateManyWithoutTripLineNestedInput
  }

  export type TripLineUncheckedUpdateManyWithoutEventInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArmadaCreateManyDestinationInput = {
    id?: number
    name: string
    address?: string | null
    phone?: string | null
    terminal?: string | null
    status?: boolean
    createdAt?: Date | string
    updatedAt: Date | string
  }

  export type BusCreateManyDestinationInput = {
    id?: number
    name: string
    nopol: string
    seats: number
    createdAt?: Date | string
    updatedAt?: Date | string
    armadaId?: number | null
    transportGroupId?: number | null
    status?: string
  }

  export type RouteCreateManyOriginInput = {
    id?: number
    eventId?: number
    destinationId: number
    transportGroupId?: number
    capacityTotal?: number
    capacityUsed?: number
    quota?: number
    busId?: number | null
    price?: Decimal | DecimalJsLike | number | string
    duration?: number | null
    departureDate?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RouteCreateManyDestinationInput = {
    id?: number
    eventId?: number
    originId: number
    transportGroupId?: number
    capacityTotal?: number
    capacityUsed?: number
    quota?: number
    busId?: number | null
    price?: Decimal | DecimalJsLike | number | string
    duration?: number | null
    departureDate?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TripLineStopCreateManyDestinationInput = {
    id?: number
    tripLineId: number
    stopOrder: number
  }

  export type ArmadaUpdateWithoutDestinationInput = {
    name?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    terminal?: NullableStringFieldUpdateOperationsInput | string | null
    status?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Bus?: BusUpdateManyWithoutArmadaNestedInput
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
    Bus?: BusUncheckedUpdateManyWithoutArmadaNestedInput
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
    Armada?: ArmadaUpdateOneWithoutBusNestedInput
    transportGroup?: TransportGroupUpdateOneWithoutBusesNestedInput
    registrants?: RegistrantUpdateManyWithoutBusNestedInput
    routes?: RouteUpdateManyWithoutBusNestedInput
  }

  export type BusUncheckedUpdateWithoutDestinationInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    armadaId?: NullableIntFieldUpdateOperationsInput | number | null
    transportGroupId?: NullableIntFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    registrants?: RegistrantUncheckedUpdateManyWithoutBusNestedInput
    routes?: RouteUncheckedUpdateManyWithoutBusNestedInput
  }

  export type BusUncheckedUpdateManyWithoutDestinationInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    armadaId?: NullableIntFieldUpdateOperationsInput | number | null
    transportGroupId?: NullableIntFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
  }

  export type RouteUpdateWithoutOriginInput = {
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    event?: EventUpdateOneRequiredWithoutRoutesNestedInput
    transportGroup?: TransportGroupUpdateOneRequiredWithoutRoutesNestedInput
    bus?: BusUpdateOneWithoutRoutesNestedInput
    destination?: DestinationUpdateOneRequiredWithoutRoutesToNestedInput
    segments?: BookingSegmentUpdateManyWithoutRouteNestedInput
    tripLines?: RouteTripLineUpdateManyWithoutRouteNestedInput
  }

  export type RouteUncheckedUpdateWithoutOriginInput = {
    id?: IntFieldUpdateOperationsInput | number
    eventId?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    transportGroupId?: IntFieldUpdateOperationsInput | number
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    busId?: NullableIntFieldUpdateOperationsInput | number | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    segments?: BookingSegmentUncheckedUpdateManyWithoutRouteNestedInput
    tripLines?: RouteTripLineUncheckedUpdateManyWithoutRouteNestedInput
  }

  export type RouteUncheckedUpdateManyWithoutOriginInput = {
    id?: IntFieldUpdateOperationsInput | number
    eventId?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    transportGroupId?: IntFieldUpdateOperationsInput | number
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    busId?: NullableIntFieldUpdateOperationsInput | number | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RouteUpdateWithoutDestinationInput = {
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    event?: EventUpdateOneRequiredWithoutRoutesNestedInput
    transportGroup?: TransportGroupUpdateOneRequiredWithoutRoutesNestedInput
    bus?: BusUpdateOneWithoutRoutesNestedInput
    origin?: DestinationUpdateOneRequiredWithoutRoutesFromNestedInput
    segments?: BookingSegmentUpdateManyWithoutRouteNestedInput
    tripLines?: RouteTripLineUpdateManyWithoutRouteNestedInput
  }

  export type RouteUncheckedUpdateWithoutDestinationInput = {
    id?: IntFieldUpdateOperationsInput | number
    eventId?: IntFieldUpdateOperationsInput | number
    originId?: IntFieldUpdateOperationsInput | number
    transportGroupId?: IntFieldUpdateOperationsInput | number
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    busId?: NullableIntFieldUpdateOperationsInput | number | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    segments?: BookingSegmentUncheckedUpdateManyWithoutRouteNestedInput
    tripLines?: RouteTripLineUncheckedUpdateManyWithoutRouteNestedInput
  }

  export type RouteUncheckedUpdateManyWithoutDestinationInput = {
    id?: IntFieldUpdateOperationsInput | number
    eventId?: IntFieldUpdateOperationsInput | number
    originId?: IntFieldUpdateOperationsInput | number
    transportGroupId?: IntFieldUpdateOperationsInput | number
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    busId?: NullableIntFieldUpdateOperationsInput | number | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TripLineStopUpdateWithoutDestinationInput = {
    stopOrder?: IntFieldUpdateOperationsInput | number
    tripLine?: TripLineUpdateOneRequiredWithoutStopsNestedInput
  }

  export type TripLineStopUncheckedUpdateWithoutDestinationInput = {
    id?: IntFieldUpdateOperationsInput | number
    tripLineId?: IntFieldUpdateOperationsInput | number
    stopOrder?: IntFieldUpdateOperationsInput | number
  }

  export type TripLineStopUncheckedUpdateManyWithoutDestinationInput = {
    id?: IntFieldUpdateOperationsInput | number
    tripLineId?: IntFieldUpdateOperationsInput | number
    stopOrder?: IntFieldUpdateOperationsInput | number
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
    bookingType?: $Enums.BookingType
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

  export type RouteCreateManyBusInput = {
    id?: number
    eventId?: number
    originId: number
    destinationId: number
    transportGroupId?: number
    capacityTotal?: number
    capacityUsed?: number
    quota?: number
    price?: Decimal | DecimalJsLike | number | string
    duration?: number | null
    departureDate?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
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
    bookingType?: EnumBookingTypeFieldUpdateOperationsInput | $Enums.BookingType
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
    segments?: BookingSegmentUpdateManyWithoutRegistrantNestedInput
    waitingListEntry?: WaitingListUpdateOneWithoutRegistrantNestedInput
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
    bookingType?: EnumBookingTypeFieldUpdateOperationsInput | $Enums.BookingType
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
    segments?: BookingSegmentUncheckedUpdateManyWithoutRegistrantNestedInput
    waitingListEntry?: WaitingListUncheckedUpdateOneWithoutRegistrantNestedInput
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
    bookingType?: EnumBookingTypeFieldUpdateOperationsInput | $Enums.BookingType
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

  export type RouteUpdateWithoutBusInput = {
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    event?: EventUpdateOneRequiredWithoutRoutesNestedInput
    transportGroup?: TransportGroupUpdateOneRequiredWithoutRoutesNestedInput
    origin?: DestinationUpdateOneRequiredWithoutRoutesFromNestedInput
    destination?: DestinationUpdateOneRequiredWithoutRoutesToNestedInput
    segments?: BookingSegmentUpdateManyWithoutRouteNestedInput
    tripLines?: RouteTripLineUpdateManyWithoutRouteNestedInput
  }

  export type RouteUncheckedUpdateWithoutBusInput = {
    id?: IntFieldUpdateOperationsInput | number
    eventId?: IntFieldUpdateOperationsInput | number
    originId?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    transportGroupId?: IntFieldUpdateOperationsInput | number
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    segments?: BookingSegmentUncheckedUpdateManyWithoutRouteNestedInput
    tripLines?: RouteTripLineUncheckedUpdateManyWithoutRouteNestedInput
  }

  export type RouteUncheckedUpdateManyWithoutBusInput = {
    id?: IntFieldUpdateOperationsInput | number
    eventId?: IntFieldUpdateOperationsInput | number
    originId?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    transportGroupId?: IntFieldUpdateOperationsInput | number
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BusCreateManyArmadaInput = {
    id?: number
    name: string
    nopol: string
    seats: number
    destinationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    transportGroupId?: number | null
    status?: string
  }

  export type BusUpdateWithoutArmadaInput = {
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    transportGroup?: TransportGroupUpdateOneWithoutBusesNestedInput
    destination?: DestinationUpdateOneRequiredWithoutBusesNestedInput
    registrants?: RegistrantUpdateManyWithoutBusNestedInput
    routes?: RouteUpdateManyWithoutBusNestedInput
  }

  export type BusUncheckedUpdateWithoutArmadaInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transportGroupId?: NullableIntFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    registrants?: RegistrantUncheckedUpdateManyWithoutBusNestedInput
    routes?: RouteUncheckedUpdateManyWithoutBusNestedInput
  }

  export type BusUncheckedUpdateManyWithoutArmadaInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transportGroupId?: NullableIntFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
  }

  export type RouteCreateManyTransportGroupInput = {
    id?: number
    eventId?: number
    originId: number
    destinationId: number
    capacityTotal?: number
    capacityUsed?: number
    quota?: number
    busId?: number | null
    price?: Decimal | DecimalJsLike | number | string
    duration?: number | null
    departureDate?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BusCreateManyTransportGroupInput = {
    id?: number
    name: string
    nopol: string
    seats: number
    destinationId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    armadaId?: number | null
    status?: string
  }

  export type RouteUpdateWithoutTransportGroupInput = {
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    event?: EventUpdateOneRequiredWithoutRoutesNestedInput
    bus?: BusUpdateOneWithoutRoutesNestedInput
    origin?: DestinationUpdateOneRequiredWithoutRoutesFromNestedInput
    destination?: DestinationUpdateOneRequiredWithoutRoutesToNestedInput
    segments?: BookingSegmentUpdateManyWithoutRouteNestedInput
    tripLines?: RouteTripLineUpdateManyWithoutRouteNestedInput
  }

  export type RouteUncheckedUpdateWithoutTransportGroupInput = {
    id?: IntFieldUpdateOperationsInput | number
    eventId?: IntFieldUpdateOperationsInput | number
    originId?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    busId?: NullableIntFieldUpdateOperationsInput | number | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    segments?: BookingSegmentUncheckedUpdateManyWithoutRouteNestedInput
    tripLines?: RouteTripLineUncheckedUpdateManyWithoutRouteNestedInput
  }

  export type RouteUncheckedUpdateManyWithoutTransportGroupInput = {
    id?: IntFieldUpdateOperationsInput | number
    eventId?: IntFieldUpdateOperationsInput | number
    originId?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    capacityTotal?: IntFieldUpdateOperationsInput | number
    capacityUsed?: IntFieldUpdateOperationsInput | number
    quota?: IntFieldUpdateOperationsInput | number
    busId?: NullableIntFieldUpdateOperationsInput | number | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    duration?: NullableIntFieldUpdateOperationsInput | number | null
    departureDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BusUpdateWithoutTransportGroupInput = {
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    Armada?: ArmadaUpdateOneWithoutBusNestedInput
    destination?: DestinationUpdateOneRequiredWithoutBusesNestedInput
    registrants?: RegistrantUpdateManyWithoutBusNestedInput
    routes?: RouteUpdateManyWithoutBusNestedInput
  }

  export type BusUncheckedUpdateWithoutTransportGroupInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    armadaId?: NullableIntFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    registrants?: RegistrantUncheckedUpdateManyWithoutBusNestedInput
    routes?: RouteUncheckedUpdateManyWithoutBusNestedInput
  }

  export type BusUncheckedUpdateManyWithoutTransportGroupInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    nopol?: StringFieldUpdateOperationsInput | string
    seats?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    armadaId?: NullableIntFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
  }

  export type BookingSegmentCreateManyRouteInput = {
    id?: string
    registrantId: string
    sequence: number
  }

  export type RouteTripLineCreateManyRouteInput = {
    id?: number
    tripLineId: number
  }

  export type BookingSegmentUpdateWithoutRouteInput = {
    id?: StringFieldUpdateOperationsInput | string
    sequence?: IntFieldUpdateOperationsInput | number
    registrant?: RegistrantUpdateOneRequiredWithoutSegmentsNestedInput
  }

  export type BookingSegmentUncheckedUpdateWithoutRouteInput = {
    id?: StringFieldUpdateOperationsInput | string
    registrantId?: StringFieldUpdateOperationsInput | string
    sequence?: IntFieldUpdateOperationsInput | number
  }

  export type BookingSegmentUncheckedUpdateManyWithoutRouteInput = {
    id?: StringFieldUpdateOperationsInput | string
    registrantId?: StringFieldUpdateOperationsInput | string
    sequence?: IntFieldUpdateOperationsInput | number
  }

  export type RouteTripLineUpdateWithoutRouteInput = {
    tripLine?: TripLineUpdateOneRequiredWithoutRoutesNestedInput
  }

  export type RouteTripLineUncheckedUpdateWithoutRouteInput = {
    id?: IntFieldUpdateOperationsInput | number
    tripLineId?: IntFieldUpdateOperationsInput | number
  }

  export type RouteTripLineUncheckedUpdateManyWithoutRouteInput = {
    id?: IntFieldUpdateOperationsInput | number
    tripLineId?: IntFieldUpdateOperationsInput | number
  }

  export type BookingSegmentCreateManyRegistrantInput = {
    id?: string
    routeId: number
    sequence: number
  }

  export type BookingSegmentUpdateWithoutRegistrantInput = {
    id?: StringFieldUpdateOperationsInput | string
    sequence?: IntFieldUpdateOperationsInput | number
    route?: RouteUpdateOneRequiredWithoutSegmentsNestedInput
  }

  export type BookingSegmentUncheckedUpdateWithoutRegistrantInput = {
    id?: StringFieldUpdateOperationsInput | string
    routeId?: IntFieldUpdateOperationsInput | number
    sequence?: IntFieldUpdateOperationsInput | number
  }

  export type BookingSegmentUncheckedUpdateManyWithoutRegistrantInput = {
    id?: StringFieldUpdateOperationsInput | string
    routeId?: IntFieldUpdateOperationsInput | number
    sequence?: IntFieldUpdateOperationsInput | number
  }

  export type TripLineStopCreateManyTripLineInput = {
    id?: number
    destinationId: number
    stopOrder: number
  }

  export type RouteTripLineCreateManyTripLineInput = {
    id?: number
    routeId: number
  }

  export type TripLineStopUpdateWithoutTripLineInput = {
    stopOrder?: IntFieldUpdateOperationsInput | number
    destination?: DestinationUpdateOneRequiredWithoutTripLineStopsNestedInput
  }

  export type TripLineStopUncheckedUpdateWithoutTripLineInput = {
    id?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    stopOrder?: IntFieldUpdateOperationsInput | number
  }

  export type TripLineStopUncheckedUpdateManyWithoutTripLineInput = {
    id?: IntFieldUpdateOperationsInput | number
    destinationId?: IntFieldUpdateOperationsInput | number
    stopOrder?: IntFieldUpdateOperationsInput | number
  }

  export type RouteTripLineUpdateWithoutTripLineInput = {
    route?: RouteUpdateOneRequiredWithoutTripLinesNestedInput
  }

  export type RouteTripLineUncheckedUpdateWithoutTripLineInput = {
    id?: IntFieldUpdateOperationsInput | number
    routeId?: IntFieldUpdateOperationsInput | number
  }

  export type RouteTripLineUncheckedUpdateManyWithoutTripLineInput = {
    id?: IntFieldUpdateOperationsInput | number
    routeId?: IntFieldUpdateOperationsInput | number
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