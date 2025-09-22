import path from 'path'
import env from '#start/env'

export const PT_NAME = 'PT'
export const PE_NAME = 'PE'
export const EMPTY_STR = ''
export const METER_TYPE_ELEC = 'Power'
export const METER_TYPE_FR_ELEC = 'Electricité'
export const METER_TYPE_GAS = 'Gas'
export const BROKER_NAME = 'Northern Gas and Power'
export const PAYMENT_METHOD = 'Direct Debit'
export const NGP_UTILITIES = 'NGP UTILITIES LIMITED'
export const SAME_AS_ABOVE = 'Same as above'
export const LOA_NGPU = {
  hloaText:
    'We give Business Energy Quotes.com permission to auto-renew our contract on the same product type if they can find a saving for our future contracts.',
  content_first:
    'We hereby authorise Business Energy Quotes Ltd & Northern Gas and Power Ltd to act on behalf of ',
  content_second:
    " in all matters pertinent to our gas and electricity supplies and service.\n\nThey are authorised to process EES (Electricity Enquiry Service) and Xoserve (the Central Data Service Provider for Britain's gas market) searches. Access current & historical; pricing, billing information,historical and copy invoices, consumption data (Including usage data directly from our Meter Operator/Data Collector/Data aggregator) and contract end date confirmations.\n\nThey are authorised to terminate our contracts in accordance with your terms and conditions.\n\nFor the avoidance of doubt, Northern Gas and Power are an energy contract broker and do not act as our agent. Northern Gas and Power will use our data to assess our energy needs and to broker a contract between us and an energy  provider\n\nThis authorisation remains in place until for a period of 12 months from the date stated above.\n\n",
  line_one_first_half:
    'We hereby authorise Business Energy Quotes Ltd and NGP Utilities Limited to act on behalf of ',
  line_one_second_half: ' in matters pertinent to our gas and electricity supplies and service.',
  line_two_first_half:
    'Business Energy Quotes Ltd and NGP Utilities Limited will provide account management services to ',
  line_two_second_half:
    " and will require access to our industry-held metering data through EES (Electricity Enquiry Service) and Xoserve (the Central Data Service Provider for Britain's gas market).",
  authorisaion_pt_1:
    'Access Current and Historic meter consumption data, copy provider invoices, pricing, billing information, contract end date confirmations and they have been given permission to speak to energy service providers on behalf \n',
  line_three_first_half:
    'I understand that Business Energy Quotes Ltd and NGP Utilities Limited are an energy contract broker and do not act as our \nagent. They will use our data to assess our energy needs and to broker a contract between ',
  line_three_second_half: ' and an energy provider.',
  line_four:
    'Authorisation will remain in place for 12 months from the date shown above OR 3 months after the last contract end date for \nspecific contracts Northern Gas and Power Ltd has brokered on our behalf.',
  loa_dockey_content_first:
    'We hereby authorise Business Energy Quotes Ltd & Northern Gas and Power Ltd to act on behalf of ',
  loa_dockey_content_second:
    " in all matters pertinent to our gas and electricity supplies and service.\n\nThey are authorised to process EES (Electricity Enquiry Service) and Xoserve (the Central Data Service Provider for Britain's gas market) searches. Access current & historical; pricing, billing information,historical and copy invoices, consumption data (Including usage data directly from our Meter Operator/Data Collector/Data aggregator) and contract end date confirmations.\n\nThey are authorised to terminate our contracts in accordance with your terms and conditions.\n\nFor the avoidance of doubt, Northern Gas and Power are an energy contract broker and do not act as our agent. Northern Gas and Power will use our data to assess our energy needs and to broker a contract between us and an energy  provider\n\nThis authorisation remains in place until for a period of 12 months from the date stated above or for the duration of the contract.\n\n",
  loa_public_content_first: 'We hereby authorise Northern Gas and Power Ltd to act on behalf of ',
  loa_public_content_second:
    " in all matters pertinent to our gas and electricity supplies and service.\n\nThey are authorised to process EES (Electricity Enquiry Service) and Xoserve (the Central Data Service Provider for Britain's gas market) searches. Access current & historical; pricing, billing information,historical and copy invoices, consumption data (Including usage data directly from our Meter Operator/Data Collector/Data aggregator) and contract end date confirmations.\n\nThey are authorised to terminate our contracts in accordance with your terms and conditions.\n\nThis authorisation remains in place until for a period of 12 months from the date stated above.\n\nFor the avoidance of doubt, Northern Gas and Power are an energy contract broker and do not act as our agent. Northern Gas and Power will use our data to assess our energy needs and to broker a contract between us and an energy provider.\n\n",
  loa_public_person_details:
    'By signing this Letter of Authority, you agree that our working relationship, formed as a result of this Letter of Authority, is governed by the terms and conditions for supply of services that are available at:\n www.ngpltd.co.uk/wp-content/uploads/2020/06/NGP-TCs-v5-1.pdf',
}
export const METER_TYPES = {
  ELECTRICITY: 'elec',
  GAS: 'gas',
}

export const COMMISSION_METER_TYPES = {
  ELECTRICITY: 'Power',
  GAS: 'Gas',
}
export const RATE_TYPES = {
  C4: 'c4',
  C5: 'c5',
}

export const YEAR_INDEX_MAP = {
  '2024': '1',
  '2025': '2',
  '2026': '3',
  '2027': '4',
}

export const FONTPATH = path.resolve('assets', 'fonts', 'ttf', 'DejaVuSans.ttf')

const generatePath = (parts: string[]) => path.resolve(...parts)

const basePath = ['assets', 'PDF']
const commonPath = [...basePath, 'Common']
const coronaElecPath = [...basePath, 'COR', 'Electric']
const coronaGasPath = [...basePath, 'COR', 'Gas']
const bglElecPath = [...basePath, 'BGL', 'Electric']
const bglGasPath = [...basePath, 'BGL', 'Gas']
const yueElecPath = [...basePath, 'YUE', 'Electric']
const yueGasPath = [...basePath, 'YUE', 'Gas']
const tgpElecPath = [...basePath, 'TGP', 'Electric']
const tgpGasPath = [...basePath, 'TGP', 'Gas']
const ennElecPath = [...basePath, 'ENN', 'Electric']
const ennGasPath = [...basePath, 'ENN', 'Gas']
const engGasPath = [...basePath, 'ENG', 'Gas']
const engElecHHPath = [...basePath, 'ENG', 'Electric', 'HH']
const engElecNHHPath = [...basePath, 'ENG', 'Electric', 'NHH']
const engElecPath = [...basePath, 'ENG', 'Electric']
const scpElecPath = [...basePath, 'SCP', 'Electric']
const scpGasPath = [...basePath, 'SCP', 'Gas']
const BGSELecPath = [...basePath, 'BGS', 'Electric']
const BGSGasPath = [...basePath, 'BGS', 'Gas']

export const paths = {
  commonPages: {
    loa: generatePath([...commonPath, 'loa.pdf']),
    commission: generatePath([...commonPath, 'commission.pdf']),
    sole: generatePath([...commonPath, 'soletrader.pdf']),
  },

  supplierPages: {
    COR: {
      elec: {
        contract: generatePath([...coronaElecPath, 'electricitycontract.pdf']),
        site: generatePath([...coronaElecPath, 'electricitysites.pdf']),
        dd: generatePath([...coronaElecPath, 'electricitydd.pdf']),
      },
      gas: {
        contract: generatePath([...coronaGasPath, 'gascontract.pdf']),
        site: generatePath([...coronaGasPath, 'gassites.pdf']),
        dd: generatePath([...coronaGasPath, 'gasdd.pdf']),
      },
    },
    BGL: {
      elec: {
        contract: generatePath([...bglElecPath, 'electricitycontract.pdf']),
        site: generatePath([...bglElecPath, 'electricitysites.pdf']),
      },
      gas: {
        contract: generatePath([...bglGasPath, 'gascontract.pdf']),
        site: generatePath([...bglGasPath, 'gassites.pdf']),
      },
    },
    YUE: {
      elec: {
        contract: generatePath([...yueElecPath, 'electricitycontract.pdf']),
        dd: generatePath([...yueElecPath, 'electricitydd.pdf']),
        termsandconditions: generatePath([...yueElecPath, 'electricityT&C.pdf']),
      },
      gas: {
        contract: generatePath([...yueGasPath, 'gascontract.pdf']),
        dd: generatePath([...yueGasPath, 'gasdd.pdf']),
        termsandconditions: generatePath([...yueGasPath, 'gasT&C.pdf']),
      },
    },
    TGP: {
      elec: {
        contract: generatePath([...tgpElecPath, 'electricitycontract.pdf']),
        dd: generatePath([...tgpElecPath, 'electricitydd.pdf']),
        terms: generatePath([...tgpElecPath, 'electricityterms.pdf']),
        conditions1: generatePath([...tgpElecPath, 'electricityconditions1.pdf']),
        conditions2: generatePath([...tgpElecPath, 'electricityconditions2.pdf']),
        conditions3: generatePath([...tgpElecPath, 'electricityconditions3.pdf']),
        site: generatePath([...tgpElecPath, 'electricitysites.pdf']),
      },
      gas: {
        contract: generatePath([...tgpGasPath, 'gascontract.pdf']),
        site: generatePath([...tgpGasPath, 'gassites.pdf']),
        terms: generatePath([...tgpGasPath, 'gasterms.pdf']),
        conditions1: generatePath([...tgpGasPath, 'gasconditions1.pdf']),
        conditions2: generatePath([...tgpGasPath, 'gasconditions2.pdf']),
        conditions3: generatePath([...tgpGasPath, 'gasconditions3.pdf'])
      },
    },
    ENN: {
      elec: {
        contract: generatePath([...ennElecPath, 'electricitycontract.pdf']),
        site: generatePath([...ennElecPath, 'electricitysites.pdf']),
        dd: generatePath([...ennElecPath, 'electricitydd.pdf']),
        termsandconditions: generatePath([...ennElecPath, 'electricitytermsandcondition.pdf']),
        declaration: generatePath([...ennElecPath, 'electricitydeclaration.pdf']),
      },
      gas: {
        contract: generatePath([...ennGasPath, 'gascontract.pdf']),
        site: generatePath([...ennGasPath, 'gassites.pdf']),
        dd: generatePath([...ennGasPath, 'gasdd.pdf']),
        termsandconditions: generatePath([...ennGasPath, 'gastermsandcondition.pdf']),
        declaration: generatePath([...ennGasPath, 'gasdeclaration.pdf']),
      },
    },
    ENG: {
      elec: {
        nhh: {
          contract: generatePath([...engElecNHHPath, 'electricitycontract.pdf']),
        },
        hh: {
          contract: generatePath([...engElecHHPath, 'electricitycontract.pdf']),
        },
        dd: generatePath([...engElecPath, 'electricitydd.pdf']),
      },
      gas: {
        contract: generatePath([...engGasPath, 'gascontract.pdf']),
        dd: generatePath([...engGasPath, 'gasdd.pdf']),
      },
    },
    SCP: {
      elec: {
        contract: generatePath([...scpElecPath, 'electricitycontract.pdf']),
        dd: generatePath([...scpElecPath, 'electricitydd.pdf']),
        termsandconditions1: generatePath([...scpElecPath, 'electricityterms1.pdf']),
        termsandconditions2: generatePath([...scpElecPath, 'electricityterms2.pdf']),
        declaration: generatePath([...scpElecPath, 'electricitydeclaration.pdf']),
        site: generatePath([...scpElecPath, 'electricitysites.pdf']),
        multisitecontract: generatePath([...scpElecPath, 'electricitymultisitecontract.pdf']),
        multisitedd: generatePath([...scpElecPath, 'electricitymultisitedd.pdf']),
        multisitedeclaration: generatePath([...scpElecPath, 'electricitymultisitedeclaration.pdf']),
      },
      gas: {
        contract: generatePath([...scpGasPath, 'gascontract.pdf']),
        dd: generatePath([...scpGasPath, 'gasdd.pdf']),
        termsandconditions1: generatePath([...scpGasPath, 'gasterms1.pdf']),
        termsandconditions2: generatePath([...scpGasPath, 'gasterms2.pdf']),
        declaration: generatePath([...scpGasPath, 'gasdeclaration.pdf']),
        site: generatePath([...scpGasPath, 'gassites.pdf']),
        multisitecontract: generatePath([...scpGasPath, 'gasmultisitecontract.pdf']),
        multisitedd: generatePath([...scpGasPath, 'gasmultisitedd.pdf']),
        multisitedeclaration: generatePath([...scpGasPath, 'gasmultisitedeclaration.pdf']),
      },
    },
    BGS: {
      elec: {
        contract: generatePath([...BGSELecPath, 'electricitycontract.pdf']),
        site: generatePath([...BGSELecPath, 'electricitysites.pdf']),
      },
      gas: {
        contract: generatePath([...BGSGasPath, 'gascontract.pdf']),
        site: generatePath([...BGSGasPath, 'gassite.pdf']),
      },
    },
  },
}

export const TABLENAMES = {
  CONTRACT_DETAILS: 'contract_details',
}

export const SYSTEMS = ['PE', 'PT']
export const ALLOWED_SYSTEMS = env.get('ALLOWED_SYSTEMS').split('~')
export const PROVIDERS = ['legalesign', 'docusign']
export const MARKET = ['UK', 'FR']
export const COMPANY_TYPES = { PARTNERSHIP: 'partnership', SOLETRADER: 'soletrader' }
export const SUPPLIERS = {
  ENN: 'EON Next',
  BGL: 'British Gas Lite',
  TGP: 'Total Gas & Power',
  BGS: 'British Gas SME',
  ENG: 'Engie',
  YUE: 'YU Energie',
  COR: 'Corona Energy',
  SCP: 'Scottish Power',
}

export const TAG_KEY = {
  PARTNER: 'partner_',
  SITE: 'site_',
}
export const SITE_COUNT = {
  COR: {
    ELEC: 3,
    GAS: 25,
  },
}

export const SITE_CONFIG = {
  PARTNER: {
    siteCount: 3,
    offset: [0, 213, 425],
  },
  COR: {
    elec: {
      siteCount: 3,
      offset: [0, 251, 501],
    },
    gas: {
      siteCount: 25,
      offset: [0, 15, 30, 45, 60, 75, 90, 105],
    },
  },
  BGL: {
    elec: {
      siteCount: 9,
      offset: [0, 22, 43, 63, 85, 105],
    },
    gas: {
      siteCount: 8,
      offset: [0, 25, 50, 73, 97, 120],
    },
  },
  TGP: {
    elec: {
      siteCount: 7,
      offset: [0, 83, 166, 249, 332, 415, 497],
    },
    gas: {
      siteCount: 7,
      offset: [0, 83, 166, 249, 332, 415, 497],
    },
  },
  ENN: {
    elec: {
      siteCount: 4,
      offset: [0, 92, 184, 276],
    },
    gas: {
      siteCount: 4,
      offset: [0, 92, 184, 276],
    },
  },

  ENG: {
    elec: {
      siteCount: 5,
      offset: [0, 13, 26, 39, 52, 65],
    },
    gas: {
      siteCount: 5,
      offset: [0, 13, 26, 39, 52, 65],
    },
  },

  SCP: {
    elec: {
      siteCount: 9,
      offset: [0, 76, 152, 228, 304, 380, 456, 532, 608],
    },
    gas: {
      siteCount: 9,
      offset: [0, 76, 152, 228, 304, 380, 456, 532, 608],
    },
  },
  BGS: {
    elec: {
      siteCount: 11,
      offset: [0, 25, 50, 77, 103, 130, 160, 185, 210, 235, 260],
    },
    gas: {
      siteCount: 11,
      offset: [0, 25, 50, 77, 103, 128, 154, 179, 205, 225, 250],
    },
  },
}
