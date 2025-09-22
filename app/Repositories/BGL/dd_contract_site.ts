import { PDFDocument } from 'pdf-lib'
import { paths, SITE_CONFIG, TAG_KEY } from '#data/const'
import { PageTags } from '#config/tags'
import { ProcessedSuplierRepo } from '#repositories/index'
import fs from 'node:fs'

class BGLRepo {
  public async processSupplierPages(
    supplier: string,
    meterType: string,
    values: any,
    fontBytes: any,
    paymentType: string
  ) {
    let fieldType = paymentType === 'user' ? 'signer' : 'sender'
    const [contractBytes, siteBytes] = await Promise.all([
      this.contractPage(supplier, values, paymentType, fontBytes, meterType, fieldType),
      this.sitePage(supplier, values, paymentType, fontBytes, meterType),
    ])
    return [
      contractBytes,
      ...(siteBytes ? [siteBytes] : [])
  ]
  }

  public async contractPage(
    supplier: string,
    values: any,
    paymentType: string,
    fontBytes: any,
    meterType: string,
    fieldType: string
  ) {
    
    return ProcessedSuplierRepo.multiPages(
      paths.supplierPages[supplier][meterType].contract,
      1,
      1,
      values,
      PageTags[supplier].contractPageTags[meterType][fieldType],
      paymentType,
      supplier,
      fontBytes,
      TAG_KEY.SITE,
      1,
      meterType
    )
  }
  public async sitePage(
    supplier: string,
    values: any,
    paymentType: string,
    fontBytes: any,
    meterType: string
  ) {
    if(values.site.length > 1){
    const siteCount = PageTags.BGL.sitePageTags.multi === true ? SITE_CONFIG[supplier][meterType]['siteCount'] : 1
    const length = PageTags.BGL.sitePageTags.multi === true ? values.site.length : 1
    const pageCount = Math.ceil(length / siteCount)
    
    const offsetY = PageTags.BGL.sitePageTags.multi === true ? SITE_CONFIG[supplier][meterType]['offset'] : 1
    
    return ProcessedSuplierRepo.multiPages(
      paths.supplierPages[supplier][meterType].site,
      pageCount,
      siteCount,
      values,
      PageTags[supplier].sitePageTags[meterType],
      paymentType,
      supplier,
      fontBytes,
      TAG_KEY.SITE,
      offsetY,
      meterType
    )
  }else{
    return 
  }
  }
}
export default new BGLRepo()
