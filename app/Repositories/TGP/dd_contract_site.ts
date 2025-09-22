import { PDFDocument } from 'pdf-lib'
import fs from 'node:fs'
import { PageTags } from '#config/tags'
import { paths, SITE_CONFIG, TAG_KEY } from '#data/const'
import { ProcessedSuplierRepo } from '#repositories/index'
class TGPRepo {
  public async processSupplierPages(
    supplier: string,
    meterType: string,
    values: any,
    fontBytes: any,
    paymentType: string
  ) {
    let fieldType = paymentType === 'user' ? 'signer' : 'sender'

    const [contractBytes, siteBytes, ddBytes, TGP1Bytes, TGP2Bytes, TGP3Bytes, TGP4Bytes] =
      await Promise.all([
        this.contractPage(supplier, values, paymentType, fontBytes, meterType),
        values?.site?.length > 1
          ? this.sitePage(supplier, values, paymentType, fontBytes, meterType)
          : Promise.resolve(null),
        this.ddPage(supplier, values, paymentType, fontBytes, meterType, fieldType),
        this.termsPage(supplier, values, paymentType, fontBytes, meterType),
        this.conditions1Page(supplier, values, paymentType, fontBytes, meterType),
        this.conditions2Page(supplier, values, paymentType, fontBytes, meterType),
        this.conditions3Page(supplier, values, paymentType, fontBytes, meterType),
      ])
    return [
      contractBytes,
      ...(siteBytes ? [siteBytes] : []),
      ddBytes,
      TGP1Bytes,
      TGP2Bytes,
      TGP3Bytes,
      TGP4Bytes,
    ]
  }

  public async contractPage(
    supplier: string,
    values: any,
    paymentType: string,
    fontBytes: any,
    meterType: string
  ) {
    if (values.site?.length > 1) {
      if (values.billing_address === values.company_address) {
        values.billing_address = ''
      }
      if (values.billing_postcode === values.company_postcode) {
        values.billing_postcode = ''
      }
      return ProcessedSuplierRepo.singlePage(
        paths.supplierPages[supplier][meterType].contract,
        PageTags.TGP.contractPageTags[meterType],
        supplier,
        values,
        paymentType,
        fontBytes
      )
    } else {
  
      const offsetY =
        PageTags.TGP.contractPageTags.multi === true
          ? SITE_CONFIG[supplier][meterType]['offset']
          : 1
      if (values.site[0].site_address === values.company_address) {
        values.site[0].site_address = ''
      }
      if (values.billing_address === values.company_address) {
        values.billing_address = ''
      }
      if (values.billing_postcode === values.company_postcode) {
        values.billing_postcode = ''
      }
      if (values.site[0].site_postcode === values.company_postcode) {
        values.site[0].site_postcode = ''
      }
      return ProcessedSuplierRepo.multiPages(
        paths.supplierPages[supplier][meterType].contract,
        1,
        1,
        values,
        PageTags.TGP.contractPageTags[meterType],
        paymentType,
        supplier,
        fontBytes,
        TAG_KEY.SITE,
        offsetY,
        meterType
      )
    }
  }

  public async sitePage(
    supplier: string,
    values: any,
    paymentType: string,
    fontBytes: any,
    meterType: string
  ) {
    if (!values?.site || values.site.length === 1) {
      return '' // no sites page
    }
    const siteCount =
      PageTags.TGP.sitePageTags.multi === true ? SITE_CONFIG[supplier][meterType]['siteCount'] : 1
    const length = PageTags.TGP.sitePageTags.multi === true ? values.site.length : 1

    const pageCount = Math.ceil(length / siteCount)
    const offsetY =
      PageTags.TGP.sitePageTags.multi === true ? SITE_CONFIG[supplier][meterType]['offset'] : 1

    return ProcessedSuplierRepo.multiPages(
      paths.supplierPages[supplier][meterType].site,
      pageCount,
      siteCount,
      values,
      PageTags.TGP.sitePageTags[meterType],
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
      paths.supplierPages.TGP.elec.dd,
      PageTags.TGP.ddPageTags[meterType][fieldType],
      supplier,
      values,
      paymentType,
      fontBytes,
      PageTags.TGP.ddPageTags[meterType]['signer']['bank_postcode']
    )
  }

    public async termsPage(
    supplier: string,
    values: any,
    paymentType: string,
    fontBytes: any,
    meterType: string
  ) {
    return ProcessedSuplierRepo.singlePage(
      paths.supplierPages.TGP[meterType].terms,
      PageTags.TGP.TermsPageTags[meterType],
      supplier,
      values,
      paymentType,
      fontBytes
    )
  }

  public async conditions1Page(
    supplier: string,
    values: any,
    paymentType: string,
    fontBytes: any,
    meterType: string
  ) {
    return ProcessedSuplierRepo.singlePage(
      paths.supplierPages.TGP[meterType].conditions1,
      PageTags.TGP.Conditions1PageTags[meterType],
      supplier,
      values,
      paymentType,
      fontBytes
    
    )
  }

  public async conditions2Page(
    supplier: string,
    values: any,
    paymentType: string,
    fontBytes: any,
    meterType: string
  ) {
    return ProcessedSuplierRepo.singlePage(
      paths.supplierPages.TGP[meterType].conditions2,
      PageTags.TGP.Conditions2PageTags[meterType],
      supplier,
      values,
      paymentType,
      fontBytes
     
    )
  }

  public async conditions3Page(
    supplier: string,
    values: any,
    paymentType: string,
    fontBytes: any,
    meterType: string
  ) {
    return ProcessedSuplierRepo.singlePage(
      paths.supplierPages.TGP[meterType].conditions3,
      PageTags.TGP.Conditions3PageTags[meterType],
      supplier,
      values,
      paymentType,
      fontBytes
    )
  }
}
export default new TGPRepo()
