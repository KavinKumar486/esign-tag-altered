import { defineRates, addressValidation } from '#config/utils'
import { parseISO } from 'date-fns/parseISO'
import { format } from 'date-fns/format'
import { LOA_NGPU, COMMISSION_METER_TYPES } from '#data/const'
import { NGP_UTILITIES } from '#data/const'

const separatingDigits = (obj: any, data: string, prefix: string, length: number) => {
  for (let i = 0; i < length; i++) {
    let label = prefix + '_' + (i + 1).toString()
    obj[label] = data[i]
  }
}

const separatingDates = (obj: any, data: string, prefix: string, length: number) => {
  let date = data.split('/').join('').split('')
  for (let i = 0; i < length; i++) {
    let label = prefix + '_' + (i + 1).toString()
    if (i === length - 2 || i === length - 1) {
      obj[label] = date[i + 2]
    } else {
      obj[label] = date[i]
    }
  }
}

export const generateMasterTagObject = async (payload: any) => {
  const billingAddresses = addressValidation(
    `${payload?.billingAddress?.door},${payload?.billingAddress?.street},${payload?.billingAddress?.city},${payload?.billingAddress?.postcode},${payload?.billingAddress?.country}`
  )
  const personName =
    `${payload?.person?.title || ''} ${payload?.person?.firstName || ''} ${payload?.person?.lastName || ''}`.trim()
  const companyAddress = addressValidation(
    `${payload?.company.address?.door},${payload?.company.address?.street},${payload?.company.address?.city},${payload?.company.address?.postcode},${payload?.company.address?.country}`
  )
  const supplier = payload?.supplier ? payload?.supplier : ''
  const isRenewal = payload?.currentSupplier
    ? payload?.currentSupplier?.internal
      ? payload?.currentSupplier.internal.toUpperCase() === supplier.toUpperCase()
        ? 'true'
        : 'false'
      : 'false'
    : 'false'

  //common values
  const commonMasterTags = {
    company_details: Object.values(payload?.company.address).join('\n'),
    line_one:
      LOA_NGPU.line_one_first_half + (payload?.company?.name || '') + LOA_NGPU.line_one_second_half,
    line_two:
      LOA_NGPU.line_two_first_half + (payload?.company?.name || '') + LOA_NGPU.line_two_second_half,
    authorisaion_pt_1: LOA_NGPU.authorisaion_pt_1 + (payload?.company?.name || ''),
    line_three:
      LOA_NGPU.line_three_first_half +
      (payload?.company?.name || '') +
      LOA_NGPU.line_three_second_half,
    line_four: LOA_NGPU.line_four,
    mpan_bottom: payload?.sites[0].meters[0].meter.number.substr(8, 13),
    person_name: (payload?.person?.firstName || '') + ' ' + (payload.person?.lastName || ''),
    person_job: payload?.person?.job || '',
    person_email: payload?.person?.email || '',
    person_phone: payload?.person?.mobile || payload?.person?.telephone || '',
    company_name: payload?.company?.name || '',
    commission_uplift_value: payload?.sites[0]?.meters[0]?.contract?.commission?.uplift[0]?.value || '',
    contract_start_date: payload?.sites[0]?.meters[0]?.contract?.period?.start ? format(parseISO(payload?.sites[0]?.meters[0]?.contract?.period?.start),'dd/MM/yyyy') : '',
    contract_end_date: payload?.sites[0]?.meters[0]?.contract?.period?.end ? format(parseISO(payload?.sites[0]?.meters[0]?.contract?.period?.end), 'dd/MM/yyyy') : '',
    meter_type:
      (payload?.sites[0]?.meters[0]?.meter?.type || '').toLowerCase() === 'elec'
        ? COMMISSION_METER_TYPES.ELECTRICITY
        : COMMISSION_METER_TYPES.GAS,
    tpi_cost: payload?.sites[0]?.meters[0]?.contract?.commission?.values[0]?.value || '',
    company_type: payload?.company?.type || '',
    company_code: payload?.company?.code || '',
    personName: personName,
  }

  payload.partners = (payload?.partners ?? []).map((partner: any, index: number) => {
    return {
      ...partner,
      address: Object.values(partner.address || {})
        .filter(Boolean)
        .join(','),
      number: (index + 1).toString(),
    }
  })

  const personDob = payload?.person?.dob || ''
  if (payload?.company?.type === 'partnership' || payload?.company.type === 'soletrader') {
    if (payload?.company?.type === 'partnership' && payload?.partners?.length) {
      commonMasterTags['partner'] = payload?.partners
    }
    if (payload?.company?.type === 'soletrader') {
      const soleAdderss = addressValidation(
        Object.values(payload?.company.soletraderhomeaddress).join(',')
      )
      commonMasterTags['partner'] = []
      commonMasterTags['partner'].push({
        number: '1',
        fullName: personName,
        address: soleAdderss,
        dob: personDob,
      })
    }
  }

  let supplierMasterTags = {} as any
  const isPaymentPayload = typeof payload?.payment === 'object' ? true : false
  const siteAddress = addressValidation(
    `${payload?.sites[0]?.address?.door},${payload?.sites[0]?.address?.street},${payload?.sites[0]?.address?.city},${payload?.sites[0]?.address?.postcode},${payload?.sites[0]?.address?.country}`
  )

  //contract values
  supplierMasterTags['hh'] = payload?.hh
  supplierMasterTags['company_businessType'] = payload?.company?.micro === true ? 'YES' : 'NO'
  supplierMasterTags['company_address'] = companyAddress
  supplierMasterTags['company_postcode'] = payload?.company?.address?.postcode || ''
  supplierMasterTags['soletrader_address'] = payload?.company?.soletraderhomeaddress || ''
  supplierMasterTags['person_firstname'] = payload?.person?.firstName || ''
  supplierMasterTags['person_lastname'] = payload?.person?.lastName || ''
  supplierMasterTags['person_dob'] = payload?.person?.dob || ''

  supplierMasterTags['person_telephone'] = payload.person?.telephone || ''
  supplierMasterTags['person_mobile'] = payload?.person?.mobile || ''

  supplierMasterTags['person_mobile_number'] = payload?.person?.mobile || ''
  supplierMasterTags['billing_address'] = billingAddresses
  supplierMasterTags['billing_city'] = payload?.billingAddress?.city || ''
  supplierMasterTags['billing_postcode'] = payload?.billingAddress?.postcode || ''
  supplierMasterTags['bank_name'] = payload?.payment.bank?.name || ''
  supplierMasterTags['bank_address'] = payload?.payment.bank?.address || ''
  supplierMasterTags['bank_postcode'] = payload?.payment.bank?.postcode || ''
  supplierMasterTags['account_holder_name'] = payload?.payment.account?.owner || ''
  supplierMasterTags['account_number'] = payload?.payment.account?.number || ''
  separatingDigits(
    supplierMasterTags,
    payload?.payment?.account?.number || '',
    'account_number',
    8
  )
  supplierMasterTags['branch_sort_code'] = payload?.payment.account?.sortCode || ''
  separatingDigits(supplierMasterTags,payload?.payment?.account?.sortCode || '','branch_sort_code',6);
  
  supplierMasterTags['total_consumption'] = payload?.sites[0]?.meters[0]?.consumption?.find((val: any) => val.key.toLowerCase() === 'total')?.value || '',
  supplierMasterTags['all_units_consumption'] = payload?.sites[0]?.meters[0]?.consumption?.find((val: any) => val.key.toLowerCase() === 'all units')?.value || '',
  supplierMasterTags['contract_user_name'] = payload?.sites[0]?.meters[0]?.contract?.user?.name || ''
  supplierMasterTags['contract_user_phone'] = payload?.sites[0]?.meters[0]?.contract?.user?.phone || ''
  supplierMasterTags['contract_user_email'] = payload?.sites[0]?.meters[0]?.contract?.user?.name || ''
  supplierMasterTags['contract_offer_date'] = payload?.sites[0]?.meters[0]?.contract?.offer?.date || ''
  supplierMasterTags['billing_payment_terms'] = isPaymentPayload
    ? payload.payment.directDebit.day
      ? payload.payment.directDebit.day > 1
        ? `${payload.payment.directDebit.day} days`
        : `${payload.payment.directDebit.day} day`
      : ''
    : '',
    supplierMasterTags['total_contract_commission'] = payload?.cost?.contractCost || ''

  let homeAddress:any;
  let homePostcode:any;

  if(payload.company.type=== 'soletrader' ||payload.company.type=== 'partnership'){
    if(payload.company.type=== 'soletrader'){
      homeAddress = Object.values(payload?.company?.soletraderhomeaddress).join(',')
      homePostcode = payload?.company?.soletraderhomeaddress?.postcode || ''
    }else{
      homeAddress = Object.values(payload?.company?.address).join(',')
      homePostcode= payload?.company?.soletraderhomeaddress?.postcode || ''
     }
  }
  //site values

  supplierMasterTags['contract_type_fixed_yes'] = payload?.sites[0]?.meters[0]?.contract?.offer?.type === 'fixed' ? '\u2713' : ''
  supplierMasterTags['contract_type_fixed_no'] = payload?.sites[0]?.meters[0]?.contract?.offer?.type !== 'fixed' ? '\u2713' : ''
  supplierMasterTags['ge_offered_yes'] = payload?.sites[0]?.meters[0]?.contract?.offer?.green? '\u2713' : ''
  supplierMasterTags['ge_offered_no'] = payload?.sites[0]?.meters[0]?.contract?.offer?.green? '' : '\u2713'

  separatingDates(supplierMasterTags,format(parseISO(payload?.sites[0]?.meters[0]?.contract?.period?.start || ''), 'dd/MM/yyyy'),'contract_start_date',6)

  separatingDates(supplierMasterTags,format(parseISO(payload?.sites[0].meters[0].contract.period.end || ''), 'dd/MM/yyyy'),'contract_end_date',6)

  supplierMasterTags['meter_tariff'] = payload?.sites[0]?.meters[0].meter?.tariff || ''

  const siteDetails: any = []

  let siteIndx = 1
  payload?.sites?.forEach((site: any) => {
    site.meters?.forEach((meter: any) => {
      const rates = defineRates(meter)
      const siteObj: any = {
        site_number: siteIndx.toString(),
        site_code: site?.code || '',
        site_postcode: site?.address?.postcode || '',
        site_saleType: isRenewal ? 'renewal' : 'acquisition',
        site_businessType: payload?.company?.micro === true ? 'YES' : 'NO',
        site_mpan_top: meter.meter?.number.substr(0, 8) || '',
        site_mpan_bottom: meter.meter?.number.substr(8, 13) || '',
        site_mpan_top_1: meter.meter?.number.substr(0, 2) || '',
        site_mpan_top_2: meter.meter?.number.substr(2, 3) || '',
        site_mpan_top_3: meter.meter?.number.substr(5, 3) || '',
        site_mpan_bottom_1: meter.meter?.number.substr(8, 2) || '',
        site_mpan_bottom_2: meter.meter?.number.substr(10, 4),
        site_mpan_bottom_3: meter.meter?.number.substr(14, 4) || '',
        site_mpan_bottom_4: meter.meter?.number.substr(18, 3) || '',
        site_mprn: meter.meter?.number || '',
        site_meter_serial: meter.meter?.serial || '',
        site_meter_tariff: meter.meter?.tariff || '',
        site_contract_date: meter.contract?.offer?.date || '',
        site_contract_start: meter.contract?.period?.start
          ? format(parseISO(meter.contract.period.start), 'dd/MM/yyyy')
          : '',
        site_contract_end: meter.contract?.period?.end
          ? format(parseISO(meter.contract.period.end), 'dd/MM/yyyy')
          : '',
        site_commission_type: meter.contract?.commission?.type || '',
        site_ge_offered: meter.contract?.offer?.green ? 'Yes' : 'No',
        site_ge_offered_yes: meter.contract?.offer?.green ? '\u2713' : '',
        site_ge_offered_no: meter.contract?.offer?.green ? '' : '\u2713',
        site_total_consumption: meter?.consumption?.find((val: any) => val.key.toLowerCase() === 'total')?.value || '',
    
        site_commission_uplift_value: meter?.contract?.commission.uplift[0].value || '',
        
        site_commission_uplift_values_value:
          (meter?.contract?.commission?.values[0]?.denomination || '') +
          ' ' +
          meter?.contract?.commission?.values[0]?.value,
        site_commission_upliftSplit_value:
          (meter?.contract?.commission?.values[0]?.upliftSplit[0]?.denomination || '') +
          ' ' +
          meter?.contract?.commission?.values[0]?.upliftSplit[0]?.value,
          
        site_tpi_cost: meter?.contract?.commission?.values[0]?.value || '',
        site_yearly_value: meter?.contract?.commission?.values[0]?.yearlyvalue || '',
        site_standing_charge: meter?.prices?.find((val: any) => val.key.toLowerCase() === 'standing charge')?.value || '',
        
        site_ur: rates.unitRate,
        site_dr: rates.day,
        site_nr: rates.night,
        site_wr: rates.weekDayRate,
        site_ewr: rates.EvngWeekend,
        site_ewnr: rates.weekendNight,

        //tgp
        site_offpeak: meter?.prices?.find((val: any) => val.key.toLowerCase() === 'offpeak')?.value || '',
        //ENN specific
        site_existing_new_yes_no: isRenewal ? 'Existing' : 'New',
        site_broker_commission_day: rates.unitRate
          ? meter?.contract?.commission?.uplift[0]?.value
          : rates.day
            ? meter?.contract?.commission?.uplift[0]?.value
            : '',
        site_broker_commission_night: rates.night
          ? meter?.contract?.commission?.uplift[0]?.value
          : '',
        site_broker_commission_evngweekend: rates.EvngWeekend
          ? meter?.contract?.commission?.uplift[0]?.value
          : '',
        site_contract_duration: meter?.contract?.period?.duration || '',
        site_pr: rates.unitRate ? rates.unitRate : rates.day ? rates.day : '',

        site_tpi_cost_denom:
          meter?.contract?.commission?.values[0]?.denomination ||
          ' ' + meter?.contract?.commission?.values[0]?.value ||
          '',
        // ENG specifc
        site_brokerFee:
          (payload?.company?.businesstype || '').toLowerCase() === 'micro' || (payload?.company?.businesstype || '').toLowerCase() === 'small'
            ? meter?.contract?.commission?.values[0]?.value
            : (payload?.company?.businesstype || '').toLowerCase() === 'sme'
              ? meter?.contract?.commission.uplift[0].value || ''
              : '',
        site_brokerFee_unit:
          (payload?.company?.businesstype || '').toLowerCase() === 'micro' || (payload?.company?.businesstype || '').toLowerCase() === 'small'
            ? meter?.contract?.commission?.values[0]?.denomination || ''
            : (payload?.company?.businesstype || '').toLowerCase() === 'sme'
              ? meter?.contract?.commission?.uplift[0]?.denomination || ''
              : '',
        site_duosCharge: payload?.hh?.costs
          ? payload?.hh?.costs.find(
              (val: { name: string }) => val.name.toLowerCase() === 'capacity charge'
            ).cost
          : '',

        //SCP
        site_meter_type: (meter?.meter?.type || '').toLowerCase() === 'elec' ? COMMISSION_METER_TYPES.ELECTRICITY : COMMISSION_METER_TYPES.GAS,

        //BGS
        site_contract_durationInMonths: meter?.contract?.period?.durationMonths || '',
        site_address: siteAddress,
        site_daily_charge: meter?.prices?.find((val: any) => val.key.toLowerCase() === 'standing charge')?.dailyCost || '',
      }
      siteDetails.push(siteObj)
      siteIndx++
    })
  })

  supplierMasterTags['site'] = siteDetails
  // partners values

  //static values
  supplierMasterTags['tpi_name'] = 'Northern Gas and Power'

  //cor specific
  supplierMasterTags['number_of_mpans'] = siteDetails.length.toString()
  supplierMasterTags['contract_duration'] = payload?.sites[0]?.meters[0]?.contract?.period?.duration || ''

  //SCP specific
  supplierMasterTags['person_name_with_title'] =
    payload?.person?.title + ' ' + payload?.person?.firstName + ' ' + payload?.person?.lastName
  supplierMasterTags['optional_billing_address'] = billingAddresses === siteAddress ? 'SAME_AS_ABOVE' : billingAddresses
  supplierMasterTags['optional_billing_postcode'] = billingAddresses === siteAddress ? 'SAME_AS_ABOVE' : payload?.billingAddress?.postcode
  supplierMasterTags['home_address'] = (payload.company.type ==='soletrader' || payload.company.type ==='partnership')? homeAddress : ''
  supplierMasterTags['home_postcode'] = (payload.company.type ==='soletrader' || payload.company.type ==='partnership')? homePostcode : ''

  supplierMasterTags['person_title'] = payload.person?.title || ''

  supplierMasterTags['retention'] = isRenewal === 'true' ? '\u2713' : ''

  supplierMasterTags['annual_cost'] = payload?.cost?.annualCost || ''

  supplierMasterTags['standard_tariff'] = (payload?.sites[0]?.meters[0]?.meter?.tariff || '').trim().toLowerCase() === 'standard' ? '\u2713' : '',
    

  supplierMasterTags['economy7_tariff'] = (payload?.sites[0]?.meters[0]?.meter?.tariff || '').trim().toLowerCase() === 'economy7' ? '\u2713' : ''

  supplierMasterTags['evening_weekend_tariff'] = (payload?.sites[0]?.meters[0]?.meter?.tariff || '').trim().toLowerCase() === 'eveningandweekend' ? '\u2713' : ''

  supplierMasterTags['evening_weekend_night_tariff'] = (payload?.sites[0]?.meters[0]?.meter?.tariff || '').trim().toLowerCase() === 'eveningweekendandnight' ? '\u2713' : ''

  // in the controller code, was set to true

  supplierMasterTags['monthly_fixed_dd'] = '\u2713'

  // supplierMasterTags['quarterly_dd'] ='',

  // in the controller code, was set to true

  supplierMasterTags['month_var_dd'] = '\u2713'

  supplierMasterTags['initial_monthly_dd'] = payload?.cost?.monthlyCostIncCclVat || ''
  
  supplierMasterTags['mpan'] = payload?.sites[0]?.meters[0]?.meter?.number || ''

  supplierMasterTags['meter_serial_number'] = payload.sites[0].meters[0].meter.serial
    ? payload.sites[0].meters[0].meter.serial
    : ''

  //ENN specific
  supplierMasterTags['brokerReference'] = NGP_UTILITIES || ''
  supplierMasterTags['consent_email'] = '\u2713'

  //tgp specific
  supplierMasterTags['contract_durationInMonths'] = payload?.sites[0]?.meters[0]?.contract?.period?.durationMonths || ''

  const businessType =
    payload?.company?.classificationDesc && payload?.company?.classificationCode
      ? `${payload?.company?.classificationCode || ''}-${payload?.company?.classificationDesc || ''}`
      : payload?.company?.classificationDesc
        ? payload?.company?.classificationDesc || ''
        : `${payload?.company?.classificationCode || ''}`

  supplierMasterTags['business_type'] = businessType !== '-' ? businessType : ''
  supplierMasterTags['person_name_in_caps'] = personName.toLocaleUpperCase()

  //BGL specific
  supplierMasterTags['contract_durationInYears'] = payload?.sites[0]?.meters[0]?.contract?.period?.durationYears || ''
  supplierMasterTags['company_address_l1'] = payload?.company?.address?.door || ''
  supplierMasterTags['company_address_l2'] = payload?.company?.address?.street || ''
  supplierMasterTags['company_address_city'] = payload?.company?.address?.city || ''
  supplierMasterTags['company_address_postcode'] = payload?.company?.address?.postcode || ''
  supplierMasterTags['soletrader_address_l1'] = payload?.company?.soletraderhomeaddress?.door || ''
  supplierMasterTags['soletrader_address_l2'] =
    payload?.company?.soletraderhomeaddress?.street || ''
  supplierMasterTags['soletrader_address_city'] =
    payload?.company?.soletraderhomeaddress?.city || ''
  supplierMasterTags['soletrader_address_postcode'] =
    payload?.company?.soletraderhomeaddress?.postocde || ''
  supplierMasterTags['saleType'] = isRenewal ? 'renewal' : 'acquisition'
  supplierMasterTags['acquisition'] = !isRenewal ? '\u2713' : ''
  supplierMasterTags['upgrade'] = ''
  supplierMasterTags['renewal'] = isRenewal ? '\u2713' : ''
  supplierMasterTags['tenancy_date_1'] = '2'
  supplierMasterTags['tenancy_date_2'] = '2'
  supplierMasterTags['tenancy_date_3'] = '2'
  supplierMasterTags['tenancy_date_4'] = '2'
  supplierMasterTags['tenancy_date_5'] = '2'
  supplierMasterTags['tenancy_date_6'] = '2'
  supplierMasterTags['scheduleNo'] = '\u2713'
  supplierMasterTags['tenancyNo'] = '\u2713'
  supplierMasterTags['terminationNo'] = '\u2713'
  supplierMasterTags['currectSupplierNo'] = '\u2713'

  //BGS specific
  supplierMasterTags['soletrader_address'] = addressValidation(
    `${payload?.company?.soletraderhomeaddress?.door},${payload?.company?.soletraderhomeaddress?.street},${payload?.company?.soletraderhomeaddress?.city},${payload?.company?.soletraderhomeaddress?.postcode},${payload?.company?.soletraderhomeaddress?.country}`
  )
  supplierMasterTags['debt_current_supplierNo'] = '\u2713'
  supplierMasterTags['existAccRef'] = '3456'
  supplierMasterTags['customerPrevAddr'] = ''

  
  return { commonMasterTags, supplierMasterTags }
}
