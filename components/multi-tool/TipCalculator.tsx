"use client";

import React, { useState } from "react";

const TipCalculator: React.FC = () => {
  const [billAmount, setBillAmount] = useState("100");
  const [tipPercent, setTipPercent] = useState("15");
  const [numPeople, setNumPeople] = useState("1");

  const calculateTip = () => {
    const bill = parseFloat(billAmount || "0");
    const tip = (bill * parseFloat(tipPercent || "0")) / 100;
    const total = bill + tip;
    const people = parseInt(numPeople || "1", 10) || 1;
    const perPerson = total / people;

    return {
      tip: tip.toFixed(2),
      total: total.toFixed(2),
      perPerson: perPerson.toFixed(2),
    };
  };

  const tipResults = calculateTip();

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-orange-400 mb-2">
          Montant addition
        </label>
        <input
          type="number"
          value={billAmount}
          onChange={(e) => setBillAmount(e.target.value)}
          className="w-full px-4 py-3 bg-gray-900 border border-orange-500/30 rounded-xl focus:ring-2 focus:ring-orange-500 text-white placeholder-gray-500"
          placeholder="100"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-orange-400 mb-2">
          Pourcentage de pourboire: {tipPercent}%
        </label>
        <input
          type="range"
          min="0"
          max="30"
          value={tipPercent}
          onChange={(e) => setTipPercent(e.target.value)}
          className="w-full accent-orange-500"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>0%</span>
          <span>15%</span>
          <span>30%</span>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-orange-400 mb-2">
          Nombre de personnes
        </label>
        <input
          type="number"
          min="1"
          value={numPeople}
          onChange={(e) => setNumPeople(e.target.value)}
          className="w-full px-4 py-3 bg-gray-900 border border-orange-500/30 rounded-xl focus:ring-2 focus:ring-orange-500 text-white placeholder-gray-500"
        />
      </div>

      <div className="bg-gradient-to-br from-orange-500/10 to-amber-500/10 border border-orange-500/30 p-6 rounded-xl backdrop-blur-sm space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-gray-400">Pourboire</span>
          <span className="text-2xl font-bold text-orange-500">
            {tipResults.tip} €
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-400">Total</span>
          <span className="text-2xl font-bold text-orange-500">
            {tipResults.total} €
          </span>
        </div>
        <div className="flex justify-between items-center border-t border-orange-500/30 pt-4">
          <span className="text-gray-400">Par personne</span>
          <span className="text-3xl font-bold text-orange-400">
            {tipResults.perPerson} €
          </span>
        </div>
      </div>
    </div>
  );
};

export default TipCalculator;
