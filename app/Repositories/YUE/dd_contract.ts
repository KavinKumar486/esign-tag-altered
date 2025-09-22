import { PageTags } from '#config/tags'
import { paths, SITE_CONFIG, TAG_KEY } from '#data/const'
import { ProcessedSuplierRepo } from '#repositories/index'

class YueRepo {
  public async processSupplierPages(
    supplier: string,
    meterType: string,
    values: any,
    fontBytes: any,
    paymentType: string
  ) {
    let fieldType = paymentType === 'user' ? 'signer' : 'sender'

    const [contractBytes, TCBytes, ddBytes] = await Promise.all([
      this.contractPage(supplier, values, paymentType, fontBytes, meterType, fieldType),
      this.TandCPage(supplier, values, paymentType, fontBytes, meterType, fieldType),
      this.ddPage(supplier, values, paymentType, fontBytes, meterType, fieldType),
    ])

    return [
      contractBytes,
      TCBytes,
      ddBytes
    ]
  }

  public async contractPage(supplier: string, values: any, paymentType: string, fontBytes: any, meterType: string, fieldType: string) {

    return ProcessedSuplierRepo.multiPages(
      paths.supplierPages[supplier][meterType].contract,
      1,
      1,
      values,
      PageTags.YUE.contractPageTags[meterType][fieldType],
      paymentType,
      supplier,
      fontBytes,
      TAG_KEY.SITE,
      1,
      meterType
    )
  }

  public async ddPage(
    supplier: string,
    values: any,
    paymentType: string,
    fontBytes: string,
    meterType: string,
    fieldType: string
  ) {
    return ProcessedSuplierRepo.singlePage(
      paths.supplierPages.YUE[meterType].dd,
      PageTags.YUE.ddPageTags[meterType][fieldType],
      supplier,
      values,
      paymentType,
      fontBytes,
      PageTags.YUE.ddPageTags[meterType]['signer']['bank_postcode']
    )
  }

  public async TandCPage(supplier: string, values: any, paymentType: string, fontBytes: any, meterType: string, fieldType: string) {
    
    return ProcessedSuplierRepo.singlePage(
      paths.supplierPages[supplier][meterType].termsandconditions,
      PageTags.YUE.TandCPageTags[meterType][fieldType],
      supplier,
      values,
      paymentType,
      fontBytes
    )
  }
}
export default new YueRepo()
