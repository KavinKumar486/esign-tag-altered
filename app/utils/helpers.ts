export function defineRates(data: any) {
  const rates = data.consumption.filter((d: any) => d.key.toLowerCase() !== 'total').length
  if (rates > 4) {
    throw 'Invalid consumption'
  }

  if (rates === 1) {
    try {
      data.unitRate = data.prices.find((val: any) => val.key.toLowerCase() === 'all units').value
    } catch (e) {}
    return data
  }

  try {
    data.day = data.prices.find((val: any) => val.key.toLowerCase() === 'day').value
    data.night = data.prices.find((val: any) => val.key.toLowerCase() === 'night').value
  } catch (e) {}

  if (rates === 2) {
    return data
  }

  if (rates === 3) {
    try {
      data.EvngWeekend = data.prices.find((val: any) => val.key.toLowerCase() === 'weekend').value
    } catch (e) {}
    return data
  }

  if (rates === 4) {
    try {
      data.day = data.prices.find((val: any) => val.key.toLowerCase() === 'weekend day').value
      data.weekDayRate = data.prices.find((val: any) => val.key.toLowerCase() === 'day').value
      data.weekendNight = data.prices.find(
        (val: any) => val.key.toLowerCase() === 'weekend night'
      ).value
    } catch (e) {}
    return data
  }
  return data
}

export function addressValidation(address: string) {
  let addr = ''
  try {
    let addressArr = address
      .split(',')
      .filter((v: string) => v)
      .map((words: string) =>
        words
          .split(' ')
          .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
          .join(' ')
      )

    addressArr = addressArr.filter((entry: string) => entry.trim() !== '')

    addressArr.forEach((part: string, index: number) => {
      if (part) {
        addr += index !== addressArr.length - 1 ? `${part}, ` : part
      }
    })

    return addr
  } catch (e) {
    return ''
  }
}

export function processSignerFieldValue(
  fieldName: string,
  value: string,
  isPostCode: string,
  supplier: string,
  companyType: string
): string {
  const isBankField = bankField(supplier, fieldName)
  const isCreditVetting = creditVettingFields(supplier, fieldName)
  const isSecondaryDetails = secondaryDetails(supplier, fieldName)

  let field = value

  if (isBankField) {
    const dw = getFieldWidth(supplier, fieldName)
    if (isPostCode === 'payment') {
      field = value
    } else if (isPostCode === 'postcode') {
      field = fieldName === 'bank_postcode' ? `<<t=signer;l=bank_postcode;dw=${dw};fs=12>>` : value
    }
    // else keep value as-is
    else if (isPostCode === 'user') {
      const needsFont =
        fieldName.startsWith('account_number_') || fieldName.startsWith('branch_sort_code')
      const fontAttr = needsFont ? `dw=${dw};fs=12;f=53;a=c;` : `dw=${dw};fs=12;`
      field = `<<t=signer;l=${fieldName};${fontAttr}>>`
    }
  } else {
    if (fieldName === 'signingDate') {
      field = '<<t=signer;l=signingDate;f=44;fs=12>>'
    } else if (fieldName === 'signature') {
      field = '<<t=signature;h=1;>>'
    }
  }

  if (isCreditVetting) {
    const dw = getFieldWidth(supplier, fieldName)
    if (companyType === 'soletrader') {
      field = `<<t=signer;l=${fieldName};dw=${dw};fs=12>>`
    } else if (companyType === 'partnership') {
      field = `<<t=signer;l=${fieldName};dw=${dw};fs=12>>`
    } else {
      field = ''
    }
  }

  if (isSecondaryDetails) {
    const dw = getFieldWidth(supplier, fieldName)
    if (supplier === 'YUE') {
      if (companyType === 'partnership') {
        field = `<<t=signer;l=${fieldName};dw=${dw};fs=12>>`
      } else {
        field = ''
      }
    }
    if (supplier === 'ENN') {
      field = `<<t=signer;l=${fieldName};dw=${dw};fs=12>>`
    }
  }

  return field
}

export function bankField(supplier: string, fieldName: string) {
  if (supplier === 'COR') {
    return (
      fieldName.startsWith('account_number') ||
      fieldName.startsWith('branch_sort_code') ||
      fieldName.startsWith('account_holder_name') ||
      fieldName.startsWith('manager_name') ||
      fieldName.startsWith('bank_address') ||
      fieldName.startsWith('bank_postcode')
    )
  }
  if (supplier === 'BGL') {
    return (
      fieldName.startsWith('account_number') ||
      fieldName.startsWith('branch_sort_code') ||
      fieldName.startsWith('account_holder_name') ||
      fieldName.startsWith('bank_name')
    )
  }
  if (supplier === 'YUE') {
    return (
      fieldName.startsWith('account_number') ||
      fieldName.startsWith('branch_sort_code') ||
      fieldName.startsWith('account_holder_name') ||
      fieldName.startsWith('bank_name') ||
      fieldName.startsWith('bank_address') ||
      fieldName.startsWith('bank_postcode')
    )
  }
  if (supplier === 'ENN') {
    return (
      fieldName.startsWith('account_number') ||
      fieldName.startsWith('branch_sort_code') ||
      fieldName.startsWith('bank_postcode') ||
      fieldName.startsWith('account_holder_name') ||
      fieldName.startsWith('bank_name') ||
      fieldName.startsWith('bank_address')
    )
  }
  if (supplier === 'TGP') {
    return (
      fieldName.startsWith('account_') ||
      fieldName.startsWith('branch_sort_code') ||
      fieldName.startsWith('bank_')
    )
  }
  if (supplier === 'ENG') {
    return (
      fieldName.startsWith('account_number') ||
      fieldName.startsWith('branch_sort_code') ||
      fieldName.startsWith('account_holder_name') ||
      fieldName.startsWith('bank_name') ||
      fieldName.startsWith('bank_address') ||
      fieldName.startsWith('bank_postcode')
    )
  }
  if (supplier === 'SCP') {
    return (
      fieldName.startsWith('bank_postcode') ||
      fieldName.startsWith('account_holder_name') ||
      fieldName.startsWith('bank_name') ||
      fieldName.startsWith('bank_address') ||
      fieldName.startsWith('account_number') ||
      fieldName.startsWith('branch_sort_code')
    )
  }
}

function creditVettingFields(supplier: string, fieldName: string) {
  if (supplier === 'YUE') {
    return fieldName.startsWith('vetting')
  }
}

function secondaryDetails(supplier: string, fieldName: string) {
  if (supplier === 'YUE') {
    return fieldName.startsWith('secondary')
  }
  if (supplier === 'ENN') {
    return fieldName.startsWith('director')
  }
}

function getFieldWidth(supplier: string, fieldName: string): number {
  if (supplier === 'COR') {
    if (fieldName.startsWith('account_number') || fieldName.startsWith('branch_sort_code')) {
      return 20
    } else if (fieldName === 'bank_postcode') {
      return 70
    } else if (fieldName === 'bank_address') {
      return 200
    } else if (fieldName === 'bank_name') {
      return 190
    }
    return 250
  }
  if (supplier === 'BGL') {
    if (fieldName.startsWith('account_number') || fieldName.startsWith('branch_sort_code')) {
      return 1
    }
    return 70
  }
  if (supplier === 'YUE') {
    if (fieldName.startsWith('account_number') || fieldName.startsWith('branch_sort_code')) {
      return 1
    }
    return 150
  }
  if (supplier === 'ENN') {
    if (fieldName.startsWith('account_number') || fieldName.startsWith('branch_sort_code')) {
      return 5
    } else if (fieldName === 'bank_postcode') {
      return 70
    } else if (fieldName === 'bank_name') {
      return 150
    } else if (fieldName === 'director_dob' || fieldName === 'director_postcode') {
      return 70
    } else if (fieldName === 'director_address') {
      return 300
    }
    return 250
  }
  if (supplier === 'TGP') {
    if (fieldName.startsWith('account_holder')) {
      return 250
    }
    if (fieldName.startsWith('account_') || fieldName.startsWith('branch_sort_code')) {
      return 25
    }
    if (fieldName.startsWith('bank_post')) {
      return 100
    }
    if (fieldName.startsWith('bank_')) {
      return 240
    }
    if (fieldName.startsWith('sign')) {
      return 100
    }
    if (fieldName.startsWith('person')) {
      return 100
    }
  }
  if (supplier === 'SCP') {
    if (
      fieldName.startsWith('account_number') ||
      fieldName.startsWith('branch_sort_code') ||
      fieldName.startsWith('bank_postcode')
    ) {
      return 4
    } else if (fieldName.startsWith('bank_address')) {
      return 200
    } else if (fieldName === 'manager_name' || fieldName.startsWith('account_holder')) {
      return 190
    }
    return 250
  }

  if (supplier === 'ENG') {
    if (fieldName.startsWith('account_number') || fieldName.startsWith('branch_sort_code')) {
      return 5
    } else if (fieldName === 'bank_postcode') {
      return 60
    } else if (fieldName.startsWith('bank_address')) {
      return 200
    } else if (fieldName === 'bank_name' || fieldName.startsWith('account_holder')) {
      return 190
    }
    return 250
  }

  if (supplier === 'BGS') {
    if (fieldName.startsWith('account_number')) {
      return 1
    } 
    else if( fieldName.startsWith('branch_sort_code'))
    {
      return 10
    }
    else if (fieldName === 'account_holder_name') {
      return 200
    } else if (fieldName.startsWith('bank_')) {
      return 100
    } 
  }


  return 0
}
