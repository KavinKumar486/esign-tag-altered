import app from '@adonisjs/core/services/app'
import { HttpContext, ExceptionHandler } from '@adonisjs/core/http'
import { errors } from '@vinejs/vine'

export default class HttpExceptionHandler extends ExceptionHandler {
  /**
   * In debug mode, the exception handler will display verbose errors
   * with pretty printed stack traces.
   */
  protected debug = !app.inProduction

  /**
   * The method is used for handling errors and returning
   * response to the client
   */
  async handle(error: any, ctx: HttpContext) {
    if (error.isInternalException) {
      //return ctx.response.status(error.status || 500).send({ success: false, msg: error.code })
      return ctx.response.status(error.status || 500).send({
        success: false,
        err: HttpExceptionHandler.getError(error.code.type, error.code.source, error),
      })
    }
    if (error instanceof errors.E_VALIDATION_ERROR) {
      console.log('Validation error:', JSON.stringify(error))
      ctx.response.status(422).send({ err: JSON.stringify(error) })
    }

    if (error.message === 'Request failed with status code 401') {
      ctx.response.status(401).send('BAD_REQUEST')
    }
    return super.handle(error, ctx)
  }

  /**
   * The method is used to report error to the logging service or
   * the third party error monitoring service.
   *
   * @note You should not attempt to send a response from this method.
   */
  async report(error: unknown, ctx: HttpContext) {
    return super.report(error, ctx)
  }
  static getError = (type: string, source: string, err: any) => {
    const errorObj = {
      type: String(type),
      source: String(source),
      status: '',
      error: '',
    }

    if (err instanceof Error) {
      const e = err as any
      errorObj.status = e?.response?.status || e?.status || 500
      errorObj.error =
        e?.response?.data?.error_message ||
        e.code.err ||
        e.code ||
        e?.messages ||
        e?.message ||
        err ||
        'Error'
    } else if (typeof err === 'object' && err) {
      errorObj.status = err?.response?.status || err?.status || 500
      errorObj.error =
        err?.response?.data?.error_message ||
        err.code.err ||
        err.code ||
        err?.messages ||
        err?.message ||
        err ||
        'Error'
    } else {
      errorObj.status = err?.response?.status || err?.status || 500
      errorObj.error =
        err?.response?.data?.error_message ||
        err.code.err ||
        err.code ||
        err?.messages ||
        err?.message ||
        err ||
        'Error'
    }

    return errorObj
  }
}
