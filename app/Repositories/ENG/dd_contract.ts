import { paths, SITE_CONFIG, TAG_KEY } from '#data/const'
import { PageTags } from '#config/tags'
import { ProcessedSuplierRepo } from '#repositories/index'

class ENGRepo {
  public async processSupplierPages(
    supplier: string,
    meterType: string,
    values: any,
    fontBytes: any,
    paymentType: string
  ) {
    let fieldType = paymentType === 'user' ? 'signer' : 'sender'
    const [contractBytes, ddBytes] = await Promise.all([
      this.contractPage(supplier, values, paymentType, fontBytes, meterType, fieldType),
      this.ddPage(supplier, values, paymentType, fontBytes, meterType, fieldType),
    ])
    return [
      contractBytes,
      ddBytes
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
    let path;
    let tags;
    if( meterType === 'elec' && values.hh !== undefined){
      path = paths.supplierPages[supplier][meterType].hh.contract
      tags = PageTags[supplier].contractPageTags[meterType].hh[fieldType]
    }
    else if(meterType === 'elec'){
      path = paths.supplierPages[supplier][meterType].nhh.contract
      tags = PageTags[supplier].contractPageTags[meterType].nhh[fieldType]
    }
    else{
      path = paths.supplierPages[supplier][meterType].contract
      tags = PageTags[supplier].contractPageTags[meterType][fieldType]
    }
    
    const siteCount = PageTags.ENG.contractPageTags.multi === true ? SITE_CONFIG[supplier][meterType]['siteCount'] : 1
    const length = PageTags.ENG.contractPageTags.multi === true ? values.site?.length : 1
    const pageCount = Math.ceil(length / siteCount)
    const offsetY = PageTags.ENG.contractPageTags.multi === true ? SITE_CONFIG[supplier][meterType]['offset'] : 1
    
    return ProcessedSuplierRepo.multiPages(
      path,
      pageCount,
      siteCount,
      values,
      tags,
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
      paths.supplierPages.ENG[meterType].dd,
      PageTags.ENG.ddPageTags[meterType][fieldType],
      supplier,
      values,
      paymentType,
      fontBytes,
      PageTags.ENG.ddPageTags[meterType]['signer']['bank_postcode']
    )
  }
}
export default new ENGRepo()
