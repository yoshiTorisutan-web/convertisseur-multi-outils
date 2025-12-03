"use client";

import React, { useState, useEffect } from "react";

type Props = {
  addToHistory: (type: string, conversion: string) => void;
};

const currencies = [
  "USD",
  "EUR",
  "GBP",
  "JPY",
  "CAD",
  "AUD",
  "CHF",
  "CNY",
  "INR",
  "BRL",
];

const CurrencyConverter: React.FC<Props> = ({ addToHistory }) => {
  const [amount, setAmount] = useState("100");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");
  const [exchangeRate, setExchangeRate] = useState<number | null>(null);
  const [convertedAmount, setConvertedAmount] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!amount) return;

    (async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`
        );
        const data = await response.json();
        const rate = data.rates[toCurrency];
        setExchangeRate(rate);
        const result = (parseFloat(amount) * rate).toFixed(2);
        setConvertedAmount(result);
      } catch (error) {
        console.error("Error fetching exchange rate:", error);
        setExchangeRate(null);
      }
      setLoading(false);
    })();
  }, [fromCurrency, toCurrency, amount]);

  const convertCurrency = () => {
    if (!exchangeRate) return;
    const result = (parseFloat(amount) * exchangeRate).toFixed(2);
    setConvertedAmount(result);
    addToHistory(
      "currency",
      `${amount} ${fromCurrency} = ${result} ${toCurrency}`
    );
  };

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-orange-400 mb-2">
            Montant
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-3 bg-gray-900 border border-orange-500/30 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent text-white placeholder-gray-500"
            placeholder="100"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-orange-400 mb-2">
            De
          </label>
          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
            className="w-full px-4 py-3 bg-gray-900 border border-orange-500/30 rounded-xl focus:ring-2 focus:ring-orange-500 text-white"
          >
            {currencies.map((curr) => (
              <option key={curr} value={curr}>
                {curr}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-orange-400 mb-2">
            Vers
          </label>
          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
            className="w-full px-4 py-3 bg-gray-900 border border-orange-500/30 rounded-xl focus:ring-2 focus:ring-orange-500 text-white"
          >
            {currencies.map((curr) => (
              <option key={curr} value={curr}>
                {curr}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-end">
          <button
            onClick={convertCurrency}
            disabled={loading}
            className="w-full bg-gradient-to-r from-orange-600 to-amber-500 text-black font-semibold py-3 rounded-xl hover:from-orange-500 hover:to-amber-400 transition disabled:opacity-50 shadow-lg shadow-orange-500/20"
          >
            {loading ? "Chargement..." : "Convertir"}
          </button>
        </div>
      </div>

      {convertedAmount && (
        <div className="bg-gradient-to-br from-orange-500/10 to-amber-500/10 border border-orange-500/30 p-6 rounded-xl backdrop-blur-sm">
          <p className="text-sm text-orange-400 mb-1">Résultat</p>
          <p className="text-3xl font-bold text-orange-500">
            {convertedAmount} {toCurrency}
          </p>
          {exchangeRate && (
            <p className="text-sm text-gray-400 mt-2">
              Taux: 1 {fromCurrency} = {exchangeRate.toFixed(4)} {toCurrency}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default CurrencyConverter;
