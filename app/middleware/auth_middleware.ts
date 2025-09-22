import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'
import logger from '@adonisjs/core/services/logger'
import { v4 as uuidv4 } from 'uuid'
import env from '#start/env'

declare module '@adonisjs/core/http' {
  interface Request {
    correlationId: string
  }
}

export default class AuthMiddleware {
  async handle({ request }: HttpContext, next: NextFn) {
    const correlationId = uuidv4()

    if (!request.header('api-key')) {
      logger.error(`Missing api-key header - correlationId: ${correlationId}`)
      throw 'Missing api-key header'
    }
    if (request.header('api-key') !== env.get('API_KEY')) {
      logger.error(`Invalid api-key - correlationId: ${correlationId}`)
      throw 'Invalid api-key'
    } else {
      // Add service name and environment and correlation ID to the request context
      request.correlationId = correlationId
      return await next()
    }
  }
}
