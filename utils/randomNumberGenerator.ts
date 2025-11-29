import { Page} from "@playwright/test";

export class RandomNumberGenerator{

    generateMax2NumberDigit(): number {
        return Math.floor(Math.random() * 100);
    }

    generateMax5NumberDigit(): number {
        return Math.floor(Math.random() * 100000);
    }

    generateMax9NumberDigit(): number {
        return Math.floor(Math.random() * 1000000000);
    }

    // Generates number between 5 and 99 (inclusive)
    generateNumberBetween5And99(): number {
        return Math.floor(Math.random() * (99 - 5 + 1)) + 5;
    }

    // Generate random decimal value from 0 to 99
    generateRandomDecimal(maxDecimals: number = 4): number {
        const value = Math.random() * 100;
        return parseFloat(value.toFixed(maxDecimals));
    }
}