import { PageTags } from '#config/tags'
import { paths, SITE_CONFIG, TAG_KEY } from '#data/const'
import { ProcessedSuplierRepo } from '#repositories/index'

class ScpRepo {
  public async processSupplierPages(supplier: string, meterType: string, ScpValues: any, fontBytes: any, paymentType: string) {
    let fieldType = paymentType === 'user' ? 'signer' : 'sender'

    const [terms1Bytes, terms2Bytes, contractBytes, ddBytes, declarationBytes, siteBytes] =
      await Promise.all([
        this.termsandconditions1Page(supplier, ScpValues, paymentType, fontBytes, meterType),
        this.termsandconditions2Page(supplier, ScpValues, paymentType, fontBytes, meterType),
        ...(ScpValues?.site.length === 1
          ? [
              this.contractPage(supplier, ScpValues, paymentType, fontBytes, meterType),
              this.ddPage(supplier, ScpValues, paymentType, fontBytes, meterType, fieldType),
              this.declarationPage(
                supplier,
                ScpValues,
                paymentType,
                fontBytes,
                meterType,
                fieldType
              ),
              undefined,
            ]
          : [
              this.multisiteContractPage(supplier, ScpValues, paymentType, fontBytes, meterType),
              this.multisiteDdPage(
                supplier,
                ScpValues,
                paymentType,
                fontBytes,
                meterType,
                fieldType
              ),
              this.multisiteDeclarationPage(
                supplier,
                ScpValues,
                paymentType,
                fontBytes,
                meterType,
                fieldType
              ),
              this.sitePage(supplier, ScpValues, paymentType, fontBytes, meterType),
            ]),
      ])
    const inputDocs = [contractBytes, ddBytes,declarationBytes,terms1Bytes,terms2Bytes]
    if(siteBytes){
      inputDocs.push(siteBytes)
    }
    return inputDocs
  }
  public async contractPage(supplier: string, ScpValues: any, paymentType: string, fontBytes: any, meterType: string) {
   
    const offSet =
      PageTags.SCP.contractPageTags.multi === true ? SITE_CONFIG[supplier][meterType]['offset'] : 1

    return ProcessedSuplierRepo.multiPages(
      paths.supplierPages[supplier][meterType].contract,
      1,
      1,
      ScpValues,
      PageTags.SCP.contractPageTags[meterType],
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
    ScpValues: any,
    paymentType: string,
    fontBytes: any,
    meterType: string,
    fieldType: string
  ) {
    return ProcessedSuplierRepo.singlePage(
      paths.supplierPages[supplier][meterType].dd,
      PageTags.SCP.ddPageTags[meterType][fieldType],
      supplier,
      ScpValues,
      paymentType,
      fontBytes,
      PageTags.SCP.ddPageTags[meterType]['signer']['bank_postcode']
    )
  }

  public async declarationPage(
    supplier: string,
    ScpValues: object,
    paymentType: string,
    fontBytes: string,
    meterType: string,
    fieldType: string
  ) {
    return ProcessedSuplierRepo.singlePage(
      paths.supplierPages[supplier][meterType].declaration,
      PageTags.SCP.declarationPageTags[meterType][fieldType],
      supplier,
      ScpValues,
      paymentType,
      fontBytes
    )
  }
  public async termsandconditions1Page(
    supplier: string,
    ScpValues: object,
    paymentType: string,
    fontBytes: string,
    meterType: string
  ) {
    return ProcessedSuplierRepo.singlePage(
      paths.supplierPages[supplier][meterType].termsandconditions1,
      PageTags.SCP.termsPageTags[meterType],
      supplier,
      ScpValues,
      paymentType,
      fontBytes
    )
  }
  public async termsandconditions2Page(
    supplier: string,
    ScpValues: object,
    paymentType: string,
    fontBytes: string,
    meterType: string
  ) {

    return ProcessedSuplierRepo.singlePage(
      paths.supplierPages[supplier][meterType].termsandconditions2,
      PageTags.SCP.termsPageTags[meterType],
      supplier,
      ScpValues,
      paymentType,
      fontBytes
    )
  }

  public async sitePage(supplier: string, ScpValues: any, paymentType: string, fontBytes: any, meterType: string) {
    const siteCount =
      PageTags.SCP.sitePageTags.multi === true ? SITE_CONFIG[supplier][meterType]['siteCount'] : 1
    const length = PageTags.SCP.sitePageTags.multi === true ? ScpValues?.site.length : 1

    const pageCount = Math.ceil(length / siteCount)

    
    
    const offSet =
      PageTags.SCP.sitePageTags.multi === true ? SITE_CONFIG[supplier][meterType]['offset'] : 1

    return ProcessedSuplierRepo.multiPages(
      paths.supplierPages[supplier][meterType].site,
      pageCount,
      siteCount,
      ScpValues,
      PageTags.SCP.sitePageTags[meterType],
      paymentType,
      supplier,
      fontBytes,
      TAG_KEY.SITE,
      offSet,
      meterType

    )
  }

  public async multisiteContractPage(supplier: string, ScpValues: any, paymentType: string, fontBytes: any, meterType: string) {

    const offSet =
      PageTags.SCP.contractMultisitePageTags.multi === true ? SITE_CONFIG[supplier][meterType]['offset'] : 1

    return ProcessedSuplierRepo.multiPages(
      paths.supplierPages[supplier][meterType].multisitecontract,
      1,
      1,
      ScpValues,
      PageTags.SCP.contractMultisitePageTags[meterType],
      paymentType,
      supplier,
      fontBytes,
      TAG_KEY.SITE,
      offSet,
      meterType
    )
  }
  public async multisiteDdPage(
    supplier: string,
    ScpValues: object,
    paymentType: string,
    fontBytes: string,
    meterType: string,
    fieldType: string
  ) {
    return ProcessedSuplierRepo.singlePage(
      paths.supplierPages[supplier][meterType].multisitedd,
      PageTags.SCP.ddMultisitePageTags[meterType][fieldType],
      supplier,
      ScpValues,
      paymentType,
      fontBytes,
      PageTags.SCP.ddMultisitePageTags[meterType]['signer']['bank_postcode']
    )
  }

  public async multisiteDeclarationPage(
    supplier: string,
    ScpValues: object,
    paymentType: string,
    fontBytes: string,
    meterType: string,
    fieldType: string
  ) {
    return ProcessedSuplierRepo.singlePage(
      paths.supplierPages[supplier][meterType].multisitedeclaration,
      PageTags.SCP.declarationMultisitePageTags[meterType][fieldType],
      supplier,
      ScpValues,
      paymentType,
      fontBytes
    )
  }
}
export default new ScpRepo()