import { BaseSchema } from '@adonisjs/lucid/schema'
export default class extends BaseSchema {
  protected tableName = 'contract_details'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id', { primaryKey: true })
      table.string('correlation_id', 50).notNullable().unique()
      table.string('system', 20).notNullable()
      table.string('environment', 20).notNullable()
      table.string('reference', 20).notNullable()
      table.string('provider', 15).notNullable()
      table.string('market', 5).notNullable()
      table.json('payload').notNullable()
      table.text('response', 'longtext').nullable()
      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
