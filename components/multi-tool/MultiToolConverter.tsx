"use client";

import React, { useState } from "react";
import {
  Calculator,
  DollarSign,
  Ruler,
  Thermometer,
  History,
} from "lucide-react";
import { HistoryEntry } from "./types";
import CurrencyConverter from "./CurrencyConverter";
import UnitConverter from "./UnitConverter";
import TemperatureConverter from "./TemperatureConverter";
import TipCalculator from "./TipCalculator";
import HistoryPanel from "./HistoryPanel";

const MultiToolConverter = () => {
  const [activeTab, setActiveTab] = useState<
    "currency" | "units" | "temperature" | "tip"
  >("currency");
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const addToHistory = (type: string, conversion: string) => {
    const newEntry: HistoryEntry = {
      id: Date.now(),
      type,
      conversion,
      timestamp: new Date().toLocaleString(),
    };
    setHistory((prev) => [newEntry, ...prev].slice(0, 20));
  };

  const tabs = [
    { id: "currency" as const, label: "Devises", icon: DollarSign },
    { id: "units" as const, label: "Unités", icon: Ruler },
    { id: "temperature" as const, label: "Température", icon: Thermometer },
    { id: "tip" as const, label: "Pourboire", icon: Calculator },
  ];

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-orange-500/20">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 p-6 text-black relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="flex justify-between items-center relative z-10">
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Convertisseur Multi-Outils
          </h1>
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="p-2 bg-black/20 rounded-xl hover:bg-black/30 transition backdrop-blur-sm"
          >
            <History size={24} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-orange-500/20 bg-black/30">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-4 px-4 flex items-center justify-center gap-2 transition ${
                activeTab === tab.id
                  ? "bg-gradient-to-br from-orange-500 to-amber-500 border-b-2 border-orange-400 text-black font-semibold"
                  : "text-gray-400 hover:bg-gray-800/50 hover:text-orange-400"
              }`}
            >
              <Icon size={20} />
              <span className="font-medium hidden sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="p-6 bg-gradient-to-br from-gray-800 to-gray-900">
        {activeTab === "currency" && (
          <CurrencyConverter addToHistory={addToHistory} />
        )}
        {activeTab === "units" && <UnitConverter addToHistory={addToHistory} />}
        {activeTab === "temperature" && (
          <TemperatureConverter addToHistory={addToHistory} />
        )}
        {activeTab === "tip" && <TipCalculator />}
      </div>

      {showHistory && (
        <HistoryPanel history={history} onClose={() => setShowHistory(false)} />
      )}
    </div>
  );
};

export default MultiToolConverter;
