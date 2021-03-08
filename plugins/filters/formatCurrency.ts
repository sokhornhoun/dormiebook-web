import Vue from 'vue'

export default ({ store }: any) => {
  /**
   * Returns the currency formatted accordingly
   */
  function formatCurrency(value: number, currency: any) {
    currency = currency || store.state.app.currency

    return formatPrice(value, currency)
  }

  Vue.filter('formatCurrency', formatCurrency)

  /**
   * Returns the price passed formatted according to the system configurations for the currency
   *
   * @param price
   * @returns {*}
   */
  function formatPrice(price: number, currency: any) {
    try {
      const numberFormatted = numberFormat(
        price,
        currency.decimalDigits,
        currency.decimalSeparator,
        currency.thousandsSeparator
      )

      if (currency.currencySymbol) {
        const priceSeparator =
          currency.currencySymbolNumberOfSpaces > 0
            ? ' '.repeat(currency.currencySymbolNumberOfSpaces)
            : ''
        let priceParts = [
          numberFormatted,
          priceSeparator,
          currency.currencySymbol,
        ]

        if (currency.currencySymbolPosition === 'left') {
          priceParts = priceParts.reverse()
        }

        return priceParts.join('')
      } else {
        return numberFormatted
      }
    } catch (e) {
      return price
    }
  }

  /**
   * Helper method to format a number given a few configurations such as the separation
   * between thousands and decimals
   *
   * @param number
   * @param decimals
   * @param decPoint
   * @param thousandsSep
   * @returns {*}
   */
  function numberFormat(
    number: number,
    decimals: number,
    decPoint: string,
    thousandsSep: string
  ) {
    if (isNaN(number)) {
      return number
    }

    const negative = number < 0

    if (negative) number = number * -1

    const str = number
      .toFixed(decimals || 0)
      .toString()
      .split('.')
    const parts = []

    for (let i = str[0].length; i > 0; i -= 3) {
      parts.unshift(str[0].substring(Math.max(0, i - 3), i))
    }

    str[0] = parts.join(thousandsSep || ',')

    return (negative ? '-' : '') + str.join(decPoint || '.')
  }
}
