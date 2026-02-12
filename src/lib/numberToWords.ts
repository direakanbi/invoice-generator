/**
 * Converts a number to words (for currency).
 * Simplified implementation for the task.
 */

const units = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function convertUnderThousand(n: number): string {
    let result = '';
    if (n >= 100) {
        result += units[Math.floor(n / 100)] + ' Hundred ';
        n %= 100;
    }
    if (n >= 20) {
        result += tens[Math.floor(n / 10)] + ' ';
        n %= 10;
    }
    if (n >= 10) {
        result += teens[n - 10] + ' ';
        n = 0;
    }
    if (n > 0) {
        result += units[n] + ' ';
    }
    return result.trim();
}

export function numberToWords(n: number, currencyCode: string = 'NGN'): string {
    n = Math.floor(n);
    if (n === 0) return 'Zero ' + currencyCode;

    const currencyMap: Record<string, string> = {
        'NGN': 'Naira',
        'USD': 'Dollars',
        'EUR': 'Euros',
        'GBP': 'Pounds'
    };

    const currencyName = currencyMap[currencyCode] || currencyCode;

    const parts = [];

    if (n >= 1000000000) {
        parts.push(convertUnderThousand(Math.floor(n / 1000000000)) + ' Billion');
        n %= 1000000000;
    }
    if (n >= 1000000) {
        parts.push(convertUnderThousand(Math.floor(n / 1000000)) + ' Million');
        n %= 1000000;
    }
    if (n >= 1000) {
        parts.push(convertUnderThousand(Math.floor(n / 1000)) + ' Thousand');
        n %= 1000;
    }
    if (n > 0) {
        parts.push(convertUnderThousand(n));
    }

    return parts.join(' ') + ' ' + currencyName + ' Only';
}
