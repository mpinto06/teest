export interface CryptoDataResponseInterface {
    status: string;
    data: CryptoData;
}

export interface CryptoData {
    stats: CryptoStats;
    coins: CryptoCoin[];
}

export interface CryptoCoin {
    uuid: string;
    symbol: string;
    name: string;
    color: null | string;
    iconUrl: string;
    marketCap: string;
    price: string;
    listedAt: number;
    tier: number;
    change: string;
    rank: number;
    sparkline: Array<null | string>;
    lowVolume: boolean;
    coinrankingUrl: string;
    "24hVolume": string;
    btcPrice: string;
    contractAddresses: string[];
    isWrappedTrustless: boolean;
    wrappedTo: null | string;
}


export interface AdquiredCryptoCoin extends CryptoCoin {
    quantity: number;
}

export interface TransactionResponseInterface {

}

export interface CryptoStats {
    total: number;
    totalCoins: number;
    totalMarkets: number;
    totalExchanges: number;
    totalMarketCap: string;
    total24hVolume: string;
}