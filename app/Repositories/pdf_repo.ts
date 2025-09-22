import { Color, degrees, PDFPage, rgb } from 'pdf-lib'
export interface FieldConfig {
  rotate?: number
  bold?: any
  color?: Color
  height?: any
  length?: number
  x: number
  y: number
  size?: number
  space?: string | undefined
}
interface DrawTextConfig {
  [fieldName: string]: FieldConfig
}
class PdfRepo {
  public async drawDirectText(
    fieldName: string,
    value: string,
    config: DrawTextConfig,
    page: PDFPage,
    supplier: any,
    customFont: any,
    boldFont: any
  ) {
    const fieldConfig = config[fieldName]
    if (!fieldConfig) {
      console.warn(`Missing configuration for field: ${fieldName}`)
      return
    }
    if (typeof fieldConfig.y !== 'number' || isNaN(fieldConfig.y)) {
      console.error(`Missing or invalid 'y' for field: ${fieldName}`, fieldConfig)
    }
    let width
    if (supplier === 'COR') {
      width = fieldName.startsWith('site_') && fieldName.endsWith('name_addr')
    }
    const isTag = /<<t=\w+.*?>>/.test(value || '')
    const textColor = isTag ? rgb(1, 1, 1) : rgb(0, 0, 0) // White for tags, black for values

    page.drawText(value || '', {
      x: fieldConfig.x,
      y: fieldConfig.y,
      size: fieldConfig.size || 9,
      rotate: degrees(fieldConfig.rotate || 0),
      lineHeight: fieldConfig.height ? fieldConfig.height : 10,
      maxWidth: fieldConfig.length ? fieldConfig.length : width ? 200 : 500,
      color: fieldConfig.color ? fieldConfig.color : textColor,
      font: fieldConfig.bold ? boldFont : customFont,
    })
  }
}
export default new PdfRepo()
