import { ProcessedSuplierRepo } from '#repositories/index'
import { paths, SITE_CONFIG, TAG_KEY } from '#data/const'
import { PageTags } from '#config/tags'

class BGSRepo {
 
  public async processSupplierPages(
    suppliers: string,
    meterType: string,
    bgsValues: any,
    fontBytes: any,
    paymentType: string
  ) {
    try {
      if (!bgsValues || !bgsValues.site || !Array.isArray(bgsValues.site)) {
        throw {
          statusCode: 400,
          type: 'INVALID_INPUT',
          error: new Error('Missing or invalid "bgsValues" with the field.'),
          message: 'The bgsValues object or its site field is missing or invalid.',
          source: 'BGSRepo.processSupplierPages',
        }
      }

      const fieldType = paymentType === 'user' ? 'signer' : 'sender'
      const [contractPdfDoc, sitePageDocs] = await Promise.all([
        this.contractPage(suppliers, bgsValues, paymentType, fontBytes, meterType, fieldType),
        bgsValues?.site?.length > 1
          ? this.sitePage(suppliers, bgsValues, paymentType, fontBytes, meterType)
          : Promise.resolve(null),
      ])
      return [contractPdfDoc, ...(sitePageDocs ? [sitePageDocs] : [])]
    } catch (error) {
     
      throw error.statusCode ? error : {
        statusCode: 500,
        type: 'INTERNAL_SERVER_ERROR',
        error: error,
        message: 'Failed to process supplier pages due to an unexpected error.',
        source: 'BGSRepo.processSupplierPages',
      }
    }
  }


  public async contractPage(suppliers: string, bgsValues: any, paymentType: string, fontBytes: any, meterType: string, fieldType: string) {
    try {
      if (!paths.supplierPages[suppliers] || !paths.supplierPages[suppliers][meterType]) {
        throw {
          statusCode: 400,
          type: 'INVALID_LOOKUP',
          error: new Error('Invalid supplier or meterType lookup.'),
          message: 'The supplier or meter type provided does not have a valid path.',
          source: 'BGSRepo.contractPage',
        }
      }

      if (bgsValues.site.length > 1) {
        bgsValues.billing_address = ''
        bgsValues.billing_postcode = ''
        if (!(bgsValues.company_type === 'soletrader')) {
          bgsValues.soletrader_address = ''
        }
        return ProcessedSuplierRepo.singlePage(
          paths.supplierPages[suppliers][meterType].contract,
          PageTags[suppliers].contractPageTags[meterType][fieldType],
          suppliers,
          bgsValues,
          paymentType,
          fontBytes
        )
      } else {
        const offsetY = PageTags.BGS.contractPageTags.multi === true ? SITE_CONFIG[suppliers][meterType]['offset'] : 1
        bgsValues.billing_address = ''
        bgsValues.billing_postcode = ''
        if (!(bgsValues.company_type === 'soletrader')) {
          bgsValues.soletrader_address = ''
        }
        return ProcessedSuplierRepo.multiPages(
          paths.supplierPages[suppliers][meterType].contract,
          1,
          1,
          bgsValues,
          PageTags[suppliers].contractPageTags[meterType][fieldType],
          paymentType,
          suppliers,
          fontBytes,
          TAG_KEY.SITE,
          offsetY,
          meterType
        )
      }
    } catch (error: any) {
      if (error.code === 'ENOENT') {
        throw {
          statusCode: 404,
          type: 'FILE_NOT_FOUND',
          error: error,
          message: `Contract PDF not found at path: ${paths.supplierPages[suppliers][meterType].contract}`,
          source: 'BGSRepo.contractPage',
        }
      }
      if (error.name === 'InvalidPDFError' || error.name === 'PDFDocument.load') {
        throw {
          statusCode: 422,
          type: 'CORRUPTED_PDF',
          error: error,
          message: 'Corrupted or unreadable PDF file.',
          source: 'BGSRepo.contractPage',
        }
      }
      throw {
        statusCode: 500,
        type: 'PDF_PROCESSING_ERROR',
        error: error,
        message: 'Failed to process contract PDF file.',
        source: 'BGSRepo.contractPage',
      }
    }
  }

 
  public async sitePage(
    suppliers: string,
    bgsValues: any,
    paymentType: string,
    fontBytes: any,
    meterType: string
  ) {
    try {
      if (!paths.supplierPages[suppliers] || !paths.supplierPages[suppliers][meterType]) {
        throw {
          statusCode: 400,
          type: 'INVALID_LOOKUP',
          error: new Error('Invalid supplier or meterType lookup.'),
          message: 'The supplier or meter type provided does not have a valid path.',
          source: 'BGSRepo.sitePage',
        }
      }

      const siteCount =
        PageTags.BGS.sitePageTags.multi === true ? SITE_CONFIG[suppliers][meterType]['siteCount'] : 1
      const length = PageTags.BGS.sitePageTags.multi === true ? bgsValues.site.length : 1
      const pageCount = Math.ceil(length / pageCount)
      const offsetY =
        PageTags.BGS.sitePageTags.multi === true ? SITE_CONFIG[suppliers][meterType]['offset'] : 1
      return ProcessedSuplierRepo.multiPages(
        paths.supplierPages[suppliers][meterType].site,
        pageCount,
        siteCount,
        bgsValues,
        PageTags[suppliers].sitePageTags[meterType],
        paymentType,
        suppliers,
        fontBytes,
        TAG_KEY.SITE,
        offsetY,
        meterType
      )
    } catch (error: any) {
      if (error.code === 'ENOENT') {
        throw {
          statusCode: 404,
          type: 'FILE_NOT_FOUND',
          error: error,
          message: `Site PDF not found at path: ${paths.supplierPages[suppliers][meterType].site}`,
          source: 'BGSRepo.sitePage',
        }
      }
      if (error.name === 'InvalidPDFError' || error.name === 'PDFDocument.load') {
        throw {
          statusCode: 422,
          type: 'CORRUPTED_PDF',
          error: error,
          message: 'Corrupted or unreadable PDF file.',
          source: 'BGSRepo.sitePage',
        }
      }
      throw {
        statusCode: 500,
        type: 'PDF_PROCESSING_ERROR',
        error: error,
        message: 'Failed to process site PDF file.',
        source: 'BGSRepo.sitePage',
      }
    }
  }
}

export default new BGSRepo()