import type { HttpContext } from '@adonisjs/core/http'
import { ContractValidator } from '#validators/index'
import { SupplierRepo } from '#repositories/index'

export default class Base64Controller {
  async generatebase64({ request, response }: HttpContext) {
    const payload = await request.validateUsing(ContractValidator)
    const result = await SupplierRepo.generatebase64(payload, request.correlationId)
    return response.status(200).json(result)
  }
}
