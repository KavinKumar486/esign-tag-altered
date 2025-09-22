import { PDFDocument } from 'pdf-lib'
import { commonPageTags } from '#config/tags'
import fs from 'node:fs'
import { paths, SITE_CONFIG, TAG_KEY } from '#data/const'
import logger from '@adonisjs/core/services/logger'
import { ProcessedSuplierRepo } from '#repositories/index'

class CommonRepo {
  public async processCommonPages(
    commonValues: any,
    meterType: string,
    supplier: string,
    paymentType: string,
    fontBytes: any,
    lengthofPartners: number,
    companyType: string
  ) {
    try {
      const [loaBytes, soleBytes, commissionBytes] = await Promise.all([
        this.loaPage(supplier, commonValues, paymentType, fontBytes),
        this.solePage(
          supplier,
          commonValues,
          paymentType,
          fontBytes,
          companyType,
          lengthofPartners,
          meterType
        ),
        this.commissionPage(supplier, commonValues, paymentType, fontBytes),
      ])
      return {
        loaBytes,
        soleBytes,
        commissionBytes,
      }
    } catch (error) {
      console.log(error)

      logger.error(`Error in processCommonPages: ${error.message}`)
      throw {
        type: 'Error while processing pages',
        source: 'CommanRepo.processCommonPages',
        status: error.status || 500,
        err: error,
      }
    }
  }

  public async loaPage(supplier: string, commonValues: any, paymentType: string, fontBytes: any) {
    return await ProcessedSuplierRepo.singlePage(
      paths.commonPages.loa,
      commonPageTags.loa,
      supplier,
      commonValues,
      paymentType,
      fontBytes
    )
  }

  public async solePage(
    supplier: string,
    commonValues: any,
    paymentType: string,
    fontBytes: any,
    companyType: string,
    lengthofPartners: number,
    meterType: string
  ) {
    if (companyType === 'partnership' || companyType === 'soletrader') {
      const length = companyType === 'partnership' ? lengthofPartners : 1
      const partnerCount = SITE_CONFIG.PARTNER.siteCount
      const pageCount = Math.ceil(length / partnerCount)

      return await ProcessedSuplierRepo.multiPages(
        paths.commonPages.sole,
        pageCount,
        partnerCount,
        commonValues,
        commonPageTags.soletrader,
        paymentType,
        supplier,
        fontBytes,
        TAG_KEY.PARTNER,
        SITE_CONFIG.PARTNER.offset,
        meterType
      )
    }
  }

  public async commissionPage(
    supplier: string,
    commonValues: any,
    paymentType: string,
    fontBytes: any
  ) {
    return await ProcessedSuplierRepo.singlePage(
      paths.commonPages.commission,
      commonPageTags.commission,
      supplier,
      commonValues,
      paymentType,
      fontBytes
    )
  }
}
export default new CommonRepo()
