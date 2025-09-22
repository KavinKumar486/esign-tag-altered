import vine, { SimpleMessagesProvider } from '@vinejs/vine'
import { ALLOWED_SYSTEMS, MARKET, PROVIDERS, SUPPLIERS } from '#data/const'
import config from '@adonisjs/core/services/config'

const singleToMultimeter = (payload: any) => {
  return {
    entry: payload.entry,
    system: payload.system,
    reference: payload.reference,
    market: payload.market,
    provider: payload.provider,
    supplier: payload.supplier,
    supplier_name: payload.supplier_name,
    company: payload.company,
    sites: [
      {
        code: payload.site?.code,
        address: payload.site?.address,
        meters: [
          {
            meter: payload.meter,
            prices: payload.prices,
            consumption: payload.consumption,
            contract: {
              user: {
                email: payload.person?.email,
                name: `${payload.person?.firstName} ${payload.person?.lastName}`.trim(),
                phone: payload.person?.telephone || payload.person?.mobile,
              },
              offer: payload.contract?.offer,
              period: payload.contract?.period,
              autorenew: payload.contract?.autorenew,
              outofcontract: payload.contract?.outofcontract,
              commission: payload.contract?.commission,
            },
          },
        ],
      },
    ],
    person: payload.person,
    partners: payload?.partners,
    billingAddress: payload.billingAddress,
    payment: payload.payment,
    completeUrl: payload.completeUrl,
    currentSupplier: payload.currentSupplier,
    sendEmail: payload.sendEmail,
    addDirectDebit: payload.addDirectDebit,
    public: payload.public,
    isNGPTemplate: payload.isNGPTemplate,
    cost: payload.cost,
    hh: payload?.hh,
  }
}

const contractValidatorSchema = vine.object({
  entry: vine.number().optional(),
  system: vine.enum(ALLOWED_SYSTEMS),
  environment: vine.string().optional(),
  reference: vine.string().optional(),
  provider: vine.enum(PROVIDERS).optional(),
  market: vine.enum(MARKET),
  supplier: vine.enum(Object.keys(SUPPLIERS)),
  supplier_name: vine.string(),
  company: vine.object({
    code: vine.string().optional(),
    name: vine.string().optional(),
    type: vine.string().toLowerCase(),
    classificationCode: vine.string().optional(),
    classificationDesc: vine.string().optional(),
    employees: vine.number().optional(),
    turnover: vine.number().optional(),
    businesstype: vine.string().optional(),
    micro: vine.boolean().optional(),
    address: vine.object({
      door: vine.string().optional(),
      street: vine.string().optional(),
      city: vine.string().optional(),
      postcode: vine.string().optional(),
      country: vine.string().optional(),
    }),
    soletraderhomeaddress: vine
      .object({
        door: vine.string().optional(),
        street: vine.string().optional(),
        city: vine.string().optional(),
        postcode: vine.string().optional(),
        country: vine.string().optional(),
      })
      .optional()
      .requiredWhen('company.type', '=', 'soletrader'),
  }),
  sites: vine
    .array(
      vine.object({
        code: vine.string().nullable().optional(),
        address: vine.object({
          city: vine.string().optional(),
          line_1: vine.string().optional(),
          line_2: vine.string().optional(),
          country: vine.string().optional(),
          postcode: vine.string().optional(),
          door: vine.string().optional(),
          street: vine.string().optional(),
        }),
        meters: vine.array(
          vine.object({
            meter: vine.object({
              type: vine.string().toLowerCase().optional(),
              number: vine.string().optional(),
              serial: vine.string().optional(),
              tariff: vine.string().toUpperCase().optional(),
              tariff_code: vine.string().optional(),
            }),
            prices: vine.array(
              vine.object({
                key: vine.string().optional(),
                value: vine.unionOfTypes([vine.number(), vine.string()]),
                dailyCost: vine.string().optional(),
                monthlyCost: vine.string().optional(),
                quarterlyCost: vine.string().optional(),
                annualCost: vine.string().optional(),
                contractCost: vine.string().optional(),
              })
            ),
            consumption: vine.array(
              vine.object({
                key: vine.string().optional(),
                value: vine.string().optional(),
                totalPerContract: vine.string().optional(),
              })
            ),
            contract: vine.object({
              user: vine.object({
                email: vine.string().email(),
                name: vine.string().optional(),
                phone: vine.string().optional(),
              }),
              offer: vine.object({
                type: vine.string().optional(),
                green: vine.boolean().optional(),
                date: vine.string().optional(),
                valid: vine.string().optional(),
              }),
              period: vine.object({
                start: vine.string().optional(),
                end: vine.string().optional(),
                duration: vine.number().optional(),
                durationDays: vine.number().optional(),
                durationMonths: vine.number().optional(),
                durationYears: vine.number().optional(),
              }),
              autorenew: vine.boolean().optional(),
              outofcontract: vine.boolean().optional(),
              commission: vine.object({
                type: vine.string().optional(),
                uplift: vine.array(
                  vine.object({
                    type: vine.string().optional(),
                    value: vine.string().optional(),
                    denomination: vine.string().optional(),
                  })
                ),
                values: vine.array(
                  vine.object({
                    type: vine.string().optional(),
                    value: vine.string().optional(),
                    denomination: vine.string().optional(),
                    upliftSplit: vine.array(
                      vine.object({
                        type: vine.string().optional(),
                        value: vine.string().optional(),
                        denomination: vine.string().optional(),
                      })
                    ),
                  })
                ),
              }),
            }),
          })
        ),
      })
    )
    .optional(),
  person: vine.object({
    title: vine.string().optional(),
    lastName: vine.string().optional(),
    firstName: vine.string().optional(),
    job: vine.string().optional(),
    email: vine.string().email(),
    telephone: vine.string().optional(),
    mobile: vine.string().optional(),
    dob: vine.string().optional(),
  }),
  billingAddress: vine.object({
    door: vine.string().optional(),
    street: vine.string().optional(),
    city: vine.string().optional(),
    postcode: vine.string().optional(),
    country: vine.string().optional(),
  }),
  payment: vine.unionOfTypes([
    vine.string(),
    vine.object({
      bank: vine.object({
        name: vine.string().optional(),
        address: vine.string().optional(),
        postcode: vine.string().optional(),
      }),
      account: vine.object({
        owner: vine.string().optional(),
        number: vine.string().optional(),
        sortCode: vine.string().optional(),
      }),
      directDebit: vine.object({
        type: vine.string().optional(),
        day: vine.string().optional(),
      }),
    }),
  ]),
  completeUrl: vine.string().optional(),
  currentSupplier: vine.object({
    internal: vine.string().optional(),
    code: vine.string().optional(),
    name: vine.string().optional(),
  }),
  sendEmail: vine.boolean().optional(),
  addDirectDebit: vine.boolean().optional(),
  public: vine.boolean().optional(),
  isNGPTemplate: vine.boolean().optional(),
  partners: vine
    .array(
      vine.object({
        fullName: vine.string().optional(),
        dob: vine.string().optional(),
        address: vine.object({
          door: vine.string().optional(),
          street: vine.string().optional(),
          city: vine.string().optional(),
          postcode: vine.string().optional(),
        }),
      })
    )
    .optional()
    .requiredWhen('company.type', '=', 'partnership'),
  cost: vine
    .object({
      annualCost: vine.string().optional(),
      monthlyCost: vine.string().optional(),
      contractCost: vine.string().optional(),
      annualCcl: vine.string().optional(),
      annualVat: vine.string().optional(),
      monthlyCostIncCclVat: vine.string().optional(),
    })
    .optional(),
  hh: vine
    .object({
      info: vine.array(
        vine.object({
          name: vine.string(),
          value: vine.string().nullable(),
          section: vine.string().nullable(),
        })
      ),
      costs: vine.array(
        vine.object({
          name: vine.string(),
          unitValue: vine.string(),
          unitLabel: vine.string(),
          rateValue: vine.string(),
          rateLabel: vine.string(),
          cost: vine.string(),
          section: vine.number().nullable(),
        })
      ),
      totals: vine.array(
        vine.object({
          name: vine.string(),
          unitLabel: vine.string(),
          cost: vine.string(),
          section: vine.number().nullable(),
        })
      ),
    })
    .optional(),
})

export const ContractValidator = vine.compile(
  vine.object({
    ...contractValidatorSchema.getProperties(),
  })
)

const originalValidate = ContractValidator.validate.bind(ContractValidator)
ContractValidator.validate = async function (data: any) {
  // Prevalidation Checks
  data.market = data.market?.toUpperCase()
  data.provider = data.provider?.toLowerCase()
  data.supplier = data.supplier?.toUpperCase()
  data.system = data.system?.toUpperCase()
  data.company.type = ['soletrader', 'partnership'].includes(data.company?.type?.toLowerCase())
    ? data.company?.type?.toLowerCase()
    : data.company?.type

  let transformedData = data

  const hasSites = Array.isArray(data?.sites) && data.sites.length > 0
  const hasSingleMeter = !!data?.meter

  if (hasSites) {
    transformedData = data
  } else if (hasSingleMeter) {
    console.log('Transforming singlemeter payload to multimeter structure')
    transformedData = singleToMultimeter(data)
  } else {
    throw 'Payload must include either sites[array] (multi meter) or meter{object} (single meter)'
  }
  const validatedData = await originalValidate(transformedData)
  const [system, environment] = validatedData.system.split('-')
  validatedData.system = system
  validatedData.environment = environment ?? config.get('api.ENV')
  return validatedData
}

vine.messagesProvider = new SimpleMessagesProvider({
  required: 'The {{ field }} field is required',
})
