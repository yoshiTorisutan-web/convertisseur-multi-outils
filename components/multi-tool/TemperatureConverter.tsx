"use client";

import React, { useState } from "react";

type Props = {
  addToHistory: (type: string, conversion: string) => void;
};

const TemperatureConverter: React.FC<Props> = ({ addToHistory }) => {
  const [tempValue, setTempValue] = useState("0");
  const [fromTemp, setFromTemp] = useState("celsius");
  const [toTemp, setToTemp] = useState("fahrenheit");
  const [tempResult, setTempResult] = useState<string | null>(null);

  const convertTemperature = () => {
    const value = parseFloat(tempValue);
    let result = 0;

    if (fromTemp === toTemp) {
      result = value;
    } else if (fromTemp === "celsius" && toTemp === "fahrenheit") {
      result = (value * 9) / 5 + 32;
    } else if (fromTemp === "fahrenheit" && toTemp === "celsius") {
      result = ((value - 32) * 5) / 9;
    } else if (fromTemp === "celsius" && toTemp === "kelvin") {
      result = value + 273.15;
    } else if (fromTemp === "kelvin" && toTemp === "celsius") {
      result = value - 273.15;
    } else if (fromTemp === "fahrenheit" && toTemp === "kelvin") {
      result = ((value - 32) * 5) / 9 + 273.15;
    } else if (fromTemp === "kelvin" && toTemp === "fahrenheit") {
      result = ((value - 273.15) * 9) / 5 + 32;
    }

    const resultString = result.toFixed(2);
    setTempResult(resultString);
    addToHistory(
      "temperature",
      `${tempValue}° ${fromTemp} = ${resultString}° ${toTemp}`
    );
  };

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-orange-400 mb-2">
            Température
          </label>
          <input
            type="number"
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
            className="w-full px-4 py-3 bg-gray-900 border border-orange-500/30 rounded-xl focus:ring-2 focus:ring-orange-500 text-white placeholder-gray-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-orange-400 mb-2">
            De
          </label>
          <select
            value={fromTemp}
            onChange={(e) => setFromTemp(e.target.value)}
            className="w-full px-4 py-3 bg-gray-900 border border-orange-500/30 rounded-xl focus:ring-2 focus:ring-orange-500 text-white"
          >
            <option value="celsius">Celsius</option>
            <option value="fahrenheit">Fahrenheit</option>
            <option value="kelvin">Kelvin</option>
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-orange-400 mb-2">
            Vers
          </label>
          <select
            value={toTemp}
            onChange={(e) => setToTemp(e.target.value)}
            className="w-full px-4 py-3 bg-gray-900 border border-orange-500/30 rounded-xl focus:ring-2 focus:ring-orange-500 text-white"
          >
            <option value="celsius">Celsius</option>
            <option value="fahrenheit">Fahrenheit</option>
            <option value="kelvin">Kelvin</option>
          </select>
        </div>
        <div className="flex items-end">
          <button
            onClick={convertTemperature}
            className="w-full bg-gradient-to-r from-orange-600 to-amber-500 text-black font-semibold py-3 rounded-xl hover:from-orange-500 hover:to-amber-400 transition shadow-lg shadow-orange-500/20"
          >
            Convertir
          </button>
        </div>
      </div>

      {tempResult && (
        <div className="bg-gradient-to-br from-orange-500/10 to-amber-500/10 border border-orange-500/30 p-6 rounded-xl backdrop-blur-sm">
          <p className="text-sm text-orange-400 mb-1">Résultat</p>
          <p className="text-3xl font-bold text-orange-500">
            {tempResult}° {toTemp}
          </p>
        </div>
      )}
    </div>
  );
};

export default TemperatureConverter;
