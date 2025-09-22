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
