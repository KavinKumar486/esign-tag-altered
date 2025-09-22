import { PDFDocument } from 'pdf-lib'
import fs from 'node:fs' //uncomment if you need to write files
import { CommonRepo, CoronaRepo, BGLRepo, TGPRepo, SCPRepo, YueRepo, EnnRepo, ENGRepo, BGSRepo } from '#repositories/index'
import { ContractDetail } from '#models/index'
import logger from '@adonisjs/core/services/logger'
import { FONTPATH } from '#data/const'
import { generateMasterTagObject } from './master_tag_repo.js'

export default class SupplierRepo {
  // DB connection
  static async createContractDetail(payload: { [key: string]: any }, correlationId: string) {
    return ContractDetail.create({
      reference: payload.reference || '',
      market: payload.market || '',
      provider: payload.provider || '',
      system: payload.system || '',
      environment: payload.environment || '',
      payload: payload || {},
      correlationId: correlationId || '',
    }).catch((error) => {
      logger.error('Error creating contract detail:', error)
      throw Error('Failed to create contract detail')
    })
  }

  static async generatebase64(payload: object, correlationId: string) { 
    const contractDetail = await this.createContractDetail(
      //use query in next update
      payload,
      correlationId
    )

    const supplierPageMap = {
      COR: CoronaRepo,
      BGL: BGLRepo,
      YUE: YueRepo,
      TGP: TGPRepo,
      ENN: EnnRepo,
      ENG: ENGRepo,
      BGS: BGSRepo,
      SCP: SCPRepo
    }

    const meterType = payload?.sites[0]?.meters[0]?.meter?.type || ''
    const { commonMasterTags, supplierMasterTags } = await generateMasterTagObject(payload)

    const fontBytes = fs.readFileSync(FONTPATH)
    const paymentType =
      typeof payload?.payment === 'object'
        ? !payload?.payment?.bank?.postcode
          ? 'postcode'
          : 'payment'
        : typeof payload?.payment === 'string'
          ? 'user'
          : 'payment type not exist'

    const suppliers = payload?.supplier
    const lengthofPartners = payload?.partners.length
    const companyType = payload?.company?.type

    const [commonPageResult, supplierPageResult] = await Promise.all([
      CommonRepo.processCommonPages(
        commonMasterTags,
        meterType,
        suppliers,
        paymentType,
        fontBytes,
        lengthofPartners,
        companyType
      ),

      supplierPageMap[payload.supplier as SupplierCode].processSupplierPages(
        suppliers,
        meterType,
        { ...commonMasterTags, ...supplierMasterTags },
        fontBytes,
        paymentType
      ),
    ])

    // Add pages in order
    const pageBytes = [
      commonPageResult.loaBytes,
      ...supplierPageResult,
      ...(commonPageResult.soleBytes ? [commonPageResult.soleBytes] : []),
      commonPageResult.commissionBytes,
    ]

    const pdfDoc = await PDFDocument.create()
    // Load and add each page
    for (const bytes of pageBytes) {
      //should use let in next update
      const pageDoc = await PDFDocument.load(bytes)
      const pages = await pdfDoc.copyPages(pageDoc, pageDoc.getPageIndices())
      pages.forEach((page) => pdfDoc.addPage(page))
    }

    // Generate final PDF
    const pdfBytes = await pdfDoc.save()
    // Uncomment to debug the alignment of the PDF
    // fs.writeFileSync('contract.pdf', pdfBytes)
    const base64 = Buffer.from(pdfBytes).toString('base64')

    await contractDetail
      .merge({
        response: base64, 
      })
      .save()

    console.log('base64 updated successfully')

    return { base64 }
  }
}
