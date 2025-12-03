"use client";

import React, { useState } from "react";

type Props = {
  addToHistory: (type: string, conversion: string) => void;
};

const unitTypes: Record<"length" | "weight", Record<string, number>> = {
  length: {
    meters: 1,
    kilometers: 0.001,
    feet: 3.28084,
    miles: 0.000621371,
    inches: 39.3701,
    centimeters: 100,
  },
  weight: {
    kilograms: 1,
    grams: 1000,
    pounds: 2.20462,
    ounces: 35.274,
    tons: 0.001,
  },
};

const UnitConverter: React.FC<Props> = ({ addToHistory }) => {
  const [unitAmount, setUnitAmount] = useState("1");
  const [unitType, setUnitType] = useState<"length" | "weight">("length");
  const [fromUnit, setFromUnit] = useState("meters");
  const [toUnit, setToUnit] = useState("feet");
  const [unitResult, setUnitResult] = useState<string | null>(null);

  const convertUnits = () => {
    const value = parseFloat(unitAmount);
    const fromFactor = unitTypes[unitType][fromUnit];
    const toFactor = unitTypes[unitType][toUnit];
    const result = ((value / fromFactor) * toFactor).toFixed(4);
    setUnitResult(result);
    addToHistory("unit", `${unitAmount} ${fromUnit} = ${result} ${toUnit}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-orange-400 mb-2">
          Type unité
        </label>
        <select
          value={unitType}
          onChange={(e) => {
            const newType = e.target.value as "length" | "weight";
            setUnitType(newType);
            const keys = Object.keys(unitTypes[newType]);
            setFromUnit(keys[0]);
            setToUnit(keys[1]);
          }}
          className="w-full px-4 py-3 bg-gray-900 border border-orange-500/30 rounded-xl focus:ring-2 focus:ring-orange-500 text-white"
        >
          <option value="length">Longueur</option>
          <option value="weight">Poids</option>
        </select>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-orange-400 mb-2">
            Valeur
          </label>
          <input
            type="number"
            value={unitAmount}
            onChange={(e) => setUnitAmount(e.target.value)}
            className="w-full px-4 py-3 bg-gray-900 border border-orange-500/30 rounded-xl focus:ring-2 focus:ring-orange-500 text-white placeholder-gray-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-orange-400 mb-2">
            De
          </label>
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="w-full px-4 py-3 bg-gray-900 border border-orange-500/30 rounded-xl focus:ring-2 focus:ring-orange-500 text-white"
          >
            {Object.keys(unitTypes[unitType]).map((unit) => (
              <option key={unit} value={unit}>
                {unit}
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
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="w-full px-4 py-3 bg-gray-900 border border-orange-500/30 rounded-xl focus:ring-2 focus:ring-orange-500 text-white"
          >
            {Object.keys(unitTypes[unitType]).map((unit) => (
              <option key={unit} value={unit}>
                {unit}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-End">
          <button
            onClick={convertUnits}
            className="w-full bg-gradient-to-r from-orange-600 to-amber-500 text-black font-semibold py-3 rounded-xl hover:from-orange-500 hover:to-amber-400 transition shadow-lg shadow-orange-500/20"
          >
            Convertir
          </button>
        </div>
      </div>

      {unitResult && (
        <div className="bg-gradient-to-br from-orange-500/10 to-amber-500/10 border border-orange-500/30 p-6 rounded-xl backdrop-blur-sm">
          <p className="text-sm text-orange-400 mb-1">Résultat</p>
          <p className="text-3xl font-bold text-orange-500">
            {unitResult} {toUnit}
          </p>
        </div>
      )}
    </div>
  );
};

export default UnitConverter;
