import type {
  ApiFailure,
  AuthenticationErrorCode,
  ConnectionErrorCode,
  InternalErrorCode,
  InvalidRequestErrorCode,
  NotFoundErrorCode,
  PlanRequiredErrorCode,
  RateLimitErrorCode,
  RateLimitWindow,
  UnexpectedResponseErrorCode,
} from '../core/errors.ts'

type ErrorDetails<Code extends string> = {
  readonly cause?: unknown
  readonly code: Code
  readonly message: string
  readonly status?: number
}

// Base class for every error the client throws. Check the subclass with
// instanceof, or branch on `code` for the exact reason.
export abstract class TinyPlatesError extends Error {
  abstract readonly code: string
  readonly status: number | undefined

  constructor(details: ErrorDetails<string>) {
    super(details.message, { cause: details.cause })
    this.status = details.status
  }
}

// The API key is missing, wrong, expired or disabled.
export class AuthenticationError extends TinyPlatesError {
  readonly code: AuthenticationErrorCode
  override readonly name = 'AuthenticationError'

  constructor(details: ErrorDetails<AuthenticationErrorCode>) {
    super(details)
    this.code = details.code
  }
}

// Tiny Plates could not be reached, or did not answer in time.
export class ConnectionError extends TinyPlatesError {
  readonly code: ConnectionErrorCode
  override readonly name = 'ConnectionError'

  constructor(details: ErrorDetails<ConnectionErrorCode>) {
    super(details)
    this.code = details.code
  }
}

// Something went wrong on the Tiny Plates side. Safe to retry.
export class InternalError extends TinyPlatesError {
  readonly code: InternalErrorCode
  override readonly name = 'InternalError'

  constructor(details: ErrorDetails<InternalErrorCode>) {
    super(details)
    this.code = details.code
  }
}

// The request had a missing or invalid parameter. The message says which.
export class InvalidRequestError extends TinyPlatesError {
  readonly code: InvalidRequestErrorCode
  override readonly name = 'InvalidRequestError'

  constructor(details: ErrorDetails<InvalidRequestErrorCode>) {
    super(details)
    this.code = details.code
  }
}

// The recipe or ingredient does not exist.
export class NotFoundError extends TinyPlatesError {
  readonly code: NotFoundErrorCode
  override readonly name = 'NotFoundError'

  constructor(details: ErrorDetails<NotFoundErrorCode>) {
    super(details)
    this.code = details.code
  }
}

// The endpoint needs a business plan.
export class PlanRequiredError extends TinyPlatesError {
  readonly code: PlanRequiredErrorCode
  override readonly name = 'PlanRequiredError'

  constructor(details: ErrorDetails<PlanRequiredErrorCode>) {
    super(details)
    this.code = details.code
  }
}

// The account made too many requests this minute, or used its daily or weekly
// requests. `window` says which. `retryAfter` is the number of seconds until
// the limit frees up: within the minute for a minute limit, otherwise at the
// next midnight UTC. A weekly limit may still be spent then, and the next
// RateLimitError names the midnight after.
export class RateLimitError extends TinyPlatesError {
  readonly code: RateLimitErrorCode
  override readonly name = 'RateLimitError'
  readonly retryAfter: number | undefined
  readonly window: RateLimitWindow

  constructor(details: ErrorDetails<RateLimitErrorCode> & { readonly retryAfter: number | undefined, readonly window: RateLimitWindow }) {
    super(details)
    this.code = details.code
    this.retryAfter = details.retryAfter
    this.window = details.window
  }
}

// Tiny Plates answered with something the client doesn't recognise.
export class UnexpectedResponseError extends TinyPlatesError {
  readonly code: UnexpectedResponseErrorCode
  override readonly name = 'UnexpectedResponseError'

  constructor(details: ErrorDetails<UnexpectedResponseErrorCode>) {
    super(details)
    this.code = details.code
  }
}

export function fromApiFailure(failure: ApiFailure): TinyPlatesError {
  switch (failure.kind) {
    case 'authentication': {
      return new AuthenticationError(failure)
    }
    case 'internal': {
      return new InternalError(failure)
    }
    case 'invalid_request': {
      return new InvalidRequestError(failure)
    }
    case 'not_found': {
      return new NotFoundError(failure)
    }
    case 'plan_required': {
      return new PlanRequiredError(failure)
    }
    case 'rate_limit': {
      return new RateLimitError(failure)
    }
  }
}
