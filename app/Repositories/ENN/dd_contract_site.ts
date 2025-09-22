import { PDFDocument } from 'pdf-lib'
import fs from 'node:fs'
import { PageTags } from '#config/tags'
import { paths, SITE_CONFIG, TAG_KEY } from '#data/const'
import { ProcessedSuplierRepo } from '#repositories/index'
class EnnRepo {
  public async processSupplierPages(
    supplier: string,
    meterType: string,
    values: any,
    fontBytes:any,
    paymentType: string
  ) {
    let fieldType = paymentType === 'user' ? 'signer' : 'sender'

    const [contractBytes,elecSiteBytes,gasSiteBytes,termsandconditionsBytes,declarationBytes, ddBytes ] = await Promise.all([
      this.contractPage(supplier, values, paymentType, fontBytes, meterType),
      this.elecSitePage(supplier, values, paymentType, fontBytes, meterType),
      this.gasSitePage(supplier, values, paymentType, fontBytes, meterType),
      this.termsandconditionsPage(supplier, values, paymentType, fontBytes, meterType),
      this.declarationPage(supplier, values, paymentType, fontBytes, meterType),
      this.ddPage(supplier, values, paymentType, fontBytes, meterType, fieldType),
    ])

    return [
      contractBytes,
      declarationBytes,
      ddBytes,
      termsandconditionsBytes,
      elecSiteBytes,
      gasSiteBytes
    ]
  }
  public async termsandconditionsPage(supplier: string, values: any, paymentType: string, fontBytes: any, meterType: string){
    
    return ProcessedSuplierRepo.singlePage(
      paths.supplierPages[supplier][meterType].termsandconditions,
      PageTags.ENN.termsandconditionsPageTags[meterType]['signer'],
      supplier,
      values,
      paymentType,
      fontBytes
    )
  }
    public async schedulePage(supplier: string, values: any, paymentType: string, fontBytes: any, meterType: string){
    return ProcessedSuplierRepo.singlePage(
      paths.supplierPages[supplier][meterType].schedule,
      PageTags.ENN.schedulePageTags[meterType],
      supplier,
      values,
      paymentType,
      fontBytes

    )
  }
    public async elecSitePage(
      supplier: string,
      values: any,
      paymentType: string,
      fontBytes: any,
      meterType: string
    ) {
      if(meterType ==='gas'){
        
       return fs.readFileSync(paths.supplierPages[supplier]['elec'].site)
      }
      
      
      const siteCount =
      PageTags.ENN.sitePageTags.multi === true ? SITE_CONFIG[supplier][meterType]['siteCount'] : 1
      const length = PageTags.ENN.sitePageTags.multi === true ? values?.site.length : 1
      
      const pageCount = Math.ceil(length / siteCount)
      
     
      const offsetY = PageTags.ENN.sitePageTags.multi === true ? SITE_CONFIG[supplier][meterType]['offset'] : 1

      return ProcessedSuplierRepo.multiPages(
        paths.supplierPages[supplier][meterType].site,
        pageCount,
        siteCount,
        values,
        PageTags.ENN.sitePageTags[meterType],
        paymentType,
        supplier,
        fontBytes,      
        TAG_KEY.SITE,
        offsetY,
        meterType
      )
    }
  public async gasSitePage(
      supplier: string,
      values: any,
      paymentType: string,
      fontBytes: any,
      meterType: string
    ) {
      if(meterType ==='elec'){
        return fs.readFileSync(paths.supplierPages[supplier]['gas'].site)
        
      }
      
      const siteCount =
      PageTags.ENN.sitePageTags.multi === true ? SITE_CONFIG[supplier][meterType]['siteCount'] : 1
      const length = PageTags.ENN.sitePageTags.multi === true ? values?.site.length : 1
      
      const pageCount = Math.ceil(length / siteCount)
      
     
      const offsetY = PageTags.ENN.sitePageTags.multi === true ? SITE_CONFIG[supplier][meterType]['offset'] : 1

      return ProcessedSuplierRepo.multiPages(
        paths.supplierPages[supplier][meterType].site,
        pageCount,
        siteCount,
        values,
        PageTags.ENN.sitePageTags[meterType],
        paymentType,
        supplier,
        fontBytes,      
        TAG_KEY.SITE,
        offsetY,
        meterType
      )
    }
  public async declarationPage(supplier: string, values: any, paymentType: string, fontBytes: any, meterType: string){
    if(values?.site.length >1){

      return ProcessedSuplierRepo.singlePage(
      paths.supplierPages[supplier][meterType].declaration,
      PageTags.ENN.declarationPageTags[meterType],
      supplier,
      values,
      paymentType,
      fontBytes
    )}

    const siteCount =
      PageTags.ENN.declarationPageTags.multi === true ? SITE_CONFIG[supplier][meterType]['siteCount'] : 1
      const length = PageTags.ENN.declarationPageTags.multi === true ? values?.site.length : 1
      
      const pageCount = Math.ceil(length / siteCount)
      
      
      
      const offSet = PageTags.ENN.declarationPageTags.multi === true ? SITE_CONFIG[supplier][meterType]['offset'] : 1

    return ProcessedSuplierRepo.multiPages(
      paths.supplierPages[supplier][meterType].declaration,
      pageCount,
      siteCount,
      values,
      PageTags.ENN.declarationPageTags[meterType],
      paymentType,
      supplier,
      fontBytes,
      TAG_KEY.SITE,
      offSet,
      meterType
    )

  }
  public async contractPage(supplier: string, values: any, paymentType: string, fontBytes: any, meterType: string) {
    if(values?.site.length>1){

      return ProcessedSuplierRepo.singlePage(
        paths.supplierPages[supplier][meterType].contract,
        PageTags.ENN.contractPageTags[meterType],
        supplier,
        values,
        paymentType, 
        fontBytes
      )
    }
   
    
    
    const offSet = PageTags.ENN.contractPageTags.multi === true ? SITE_CONFIG[supplier][meterType]['offset'] : 1

    return ProcessedSuplierRepo.multiPages(
      paths.supplierPages[supplier][meterType].contract,
      1,
      1,
      values,
      PageTags.ENN.contractPageTags[meterType],
      paymentType,
      supplier,
      fontBytes,
      TAG_KEY.SITE,
      offSet,
      meterType
    )
  }


  public async ddPage(
    supplier: string,
    values: any,
    paymentType: string,
    fontBytes: any,
    meterType: string,
    fieldType: string
  ) {
    
    return ProcessedSuplierRepo.singlePage(
      paths.supplierPages.ENN[meterType].dd,
      PageTags.ENN.ddPageTags[meterType][fieldType],
      supplier,
      values,
      paymentType,
      fontBytes,
      PageTags.ENN.ddPageTags[meterType]['signer']['bank_postcode']
    )
  }
}
export default new EnnRepo()