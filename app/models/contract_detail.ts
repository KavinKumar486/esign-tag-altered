import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class ContractDetail extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare correlationId: string

  @column()
  declare payload: object

  @column()
  declare system: string

  @column()
  declare environment: string

  @column()
  declare provider: string

  @column()
  declare reference: string

  @column()
  declare market: string

  @column()
  declare response: string | null

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
