import { PDFDocument } from 'pdf-lib'
import fs from 'node:fs'
import { PageTags } from '#config/tags'
import { paths, SITE_CONFIG, TAG_KEY } from '#data/const'
import { ProcessedSuplierRepo } from '#repositories/index'
class CoronaRepo {
  public async processSupplierPages(
    supplier: string,
    meterType: string,
    values: any,
    fontBytes: any,
    paymentType: string
  ) {
    let fieldType = paymentType === 'user' ? 'signer' : 'sender'

    const [contractBytes, siteBytes, ddBytes] = await Promise.all([
      this.contractPage(supplier, values, paymentType, fontBytes, meterType),
      this.sitePage(supplier, values, paymentType, fontBytes, meterType),
      this.ddPage(supplier, values, paymentType, fontBytes, meterType, fieldType),
    ])
    return [
      contractBytes,
      siteBytes,
      ddBytes
  ]
    
  }

  public async contractPage(supplier: string, values: any, paymentType: string, fontBytes: any, meterType: string) {
    return ProcessedSuplierRepo.singlePage(
      paths.supplierPages[supplier][meterType].contract,
      PageTags.COR.contractPageTags[meterType],
      supplier,
      values,
      paymentType,
      fontBytes
    )
  }

  public async sitePage(
    supplier: string,
    values: any,
    paymentType: string,
    fontBytes: any,
    meterType: string
  ) {
    const siteCount =
    PageTags.COR.sitePageTags.multi === true ? SITE_CONFIG[supplier][meterType]['siteCount'] : 1
    const length = PageTags.COR.sitePageTags.multi === true ? values.site.length : 1
    const pageCount = Math.ceil(length / siteCount)
    const offsetY =
      PageTags.COR.sitePageTags.multi === true ? SITE_CONFIG[supplier][meterType]['offset'] : 1
    // return ProcessedSuplierRepo.multiPage(
    //   pagePdfDoc,
    //   totalPage,
    //   pageCount,
    //   values,
    //   PageTags.COR.sitePageTags[meterType],
    //   paymentType,
    //   supplier,
    //   length,
    //   fontBytes,
    //   TAG_KEY.SITE,
    //   offsetY
    // )
    return ProcessedSuplierRepo.multiPages(
      paths.supplierPages[supplier][meterType].site,
      pageCount,
      siteCount,
      values,
      PageTags.COR.sitePageTags[meterType],
      paymentType,
      supplier,
      fontBytes,
      TAG_KEY.SITE,
      offsetY,
      meterType
    )
  }

  public async ddPage(
    supplier: string,
    values: object,
    paymentType: string,
    fontBytes: string,
    meterType: string,
    fieldType: string
  ) {
    return ProcessedSuplierRepo.singlePage(
      paths.supplierPages.COR[meterType].dd,
      PageTags.COR.ddPageTags[meterType][fieldType],
      supplier,
      values,
      paymentType,
      fontBytes,
      PageTags.COR.ddPageTags[meterType]['signer']['bank_postcode']
    )
  }
}
export default new CoronaRepo()
