import { PDFDocument } from 'pdf-lib'
import { processSignerFieldValue } from '../utils/helpers.js'
import { PdfRepo } from '#repositories/index'
import fs from 'node:fs'
import fontkit from '@pdf-lib/fontkit'
import { SITE_CONFIG } from '#data/const'
import { FieldConfig } from './pdf_repo.js'

class ProcessedSuplierRepo {
  public async singlePage(
    path: string,
    tags: any,
    supplier: string,
    values: any,
    paymentType: string,
    fontBytes: any,
    postCodeTag?: any
  ) {
    
    const PageBytes = fs.readFileSync(path)
    const PdfDoc = await PDFDocument.load(PageBytes)
    const Page1 = PdfDoc.getPage(0)

    PdfDoc.registerFontkit(fontkit)

    const customFont = await PdfDoc.embedFont(fontBytes)
    const boldFont = await PdfDoc.embedFont(fontBytes)

    for (const fieldName of Object.keys(tags)) {
      if (fieldName.startsWith('site_')) {
        continue
      }

      const fieldConfig =
        paymentType === 'postcode' && fieldName === 'bank_postcode' ? postCodeTag : tags[fieldName]
      const companyType = values.company_type
      const processedValue = processSignerFieldValue(
        fieldName,
        (values[fieldName.replace(/\$[0-9]+\b/g, '')] ?? '').toString(),
        paymentType,
        supplier,
        companyType
      )
      PdfRepo.drawDirectText(
        fieldName,
        processedValue,
        { [fieldName]: fieldConfig },
        Page1,
        supplier,
        customFont,
        boldFont
      )
    }
    return await PdfDoc.save()
  }

  public async multiPages(
    path: string,
    pageCount: number,
    siteCount: number,
    values: any,
    tags: any,
    paymentType: string,
    supplier: string,
    fontBytes: any,
    tagKey: string,
    offset: number[],
    meterType: string
  ) {

    const PageBytes = fs.readFileSync(path)
    const pagePdfDoc = await PDFDocument.load(PageBytes)

    const pdfDoc = await PDFDocument.create()
    pdfDoc.registerFontkit(fontkit)
    
    const customFontsite = await pdfDoc.embedFont(fontBytes)
    const boldFont = await pdfDoc.embedFont(fontBytes)

    // filter the tags
    const configs = Object.entries(tags)
    let staticFields = configs.filter(([tagKey]) => {
      return !tagKey.startsWith('site_') && !tagKey.startsWith('partner_')
    })
    let dynamicFields = configs.filter(([tagKey]) => {
      return tagKey.startsWith('site_') || tagKey.startsWith('partner_')
    })

    const dynamicFieldValues = values[tagKey.replace('_', '')]

      let arrIndx = -1
      for (let pageIndx = 0; pageIndx < pageCount; pageIndx++) {
        const [page] = await pdfDoc.copyPages(pagePdfDoc, [0])

        if (staticFields.length !== 0) {
          for (const [tag, config] of staticFields) {
            if (!config) {
              throw new Error(`Config not found for the key : ${tag}`)
            }
            const companyType = values.company_type

            const processedValue = processSignerFieldValue(
              tag,
              (values[tag.replace(/\$[0-9]+\b/g, '')] ?? '').toString(),
              paymentType,
              supplier,
              companyType
            )
            PdfRepo.drawDirectText(
              tag,
              processedValue,
              { [tag]: config },
              page,
              supplier,
              customFontsite,
              boldFont
            )
          }
        }

        for (let section = 0; section < siteCount; section++) {
          arrIndx++
          if( dynamicFieldValues && arrIndx >= dynamicFieldValues.length) break;
          for (const [tag, config] of dynamicFields) {
            const fieldConfig = { ...config }
            // special case: only first partner shifts X
            if (tag === 'partner_number' && section === 0) {
              fieldConfig.x = config.x + 50
            }

            let offsetY

            offsetY = offset[section] || 0
            
            // apply Y offset per section
            if (supplier === 'ENN' && tag.startsWith('site_')) {
              fieldConfig.x += offsetY
            } else {
              fieldConfig.y = config.y - offsetY
            }
            
            PdfRepo.drawDirectText(
              tag,
            (dynamicFieldValues[arrIndx][tag.startsWith('partner_') ? tag.replace('partner_','') : tag.replace(/\$[0-9]+\b/g, '')] ?? '').toString(),
              { [tag]: fieldConfig },
              page,
              supplier,
              customFontsite,
              boldFont
            )
          }
        }

        pdfDoc.addPage(page)
      }
    
    return pdfDoc.save()
  }
}

export default new ProcessedSuplierRepo()

