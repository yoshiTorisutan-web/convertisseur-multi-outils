"use client";

import React from "react";
import { X } from "lucide-react";
import { HistoryEntry } from "./types";

type Props = {
  history: HistoryEntry[];
  onClose: () => void;
};

const HistoryPanel: React.FC<Props> = ({ history, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-orange-500/30 rounded-3xl shadow-2xl max-w-md w-full max-h-[80vh] overflow-hidden">
        <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 p-4 text-black flex justify-between items-center">
          <h2 className="text-xl font-bold">Historique</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-black/20 rounded-xl transition backdrop-blur-sm"
          >
            <X size={20} />
          </button>
        </div>
        <div className="overflow-y-auto max-h-[calc(80vh-80px)] p-4">
          {history.length === 0 ? (
            <p className="text-gray-400 text-center py-8">
              Aucune conversion pour le moment
            </p>
          ) : (
            <div className="space-y-3">
              {history.map((entry) => (
                <div
                  key={entry.id}
                  className="bg-gray-900/50 border border-orange-500/20 p-3 rounded-xl backdrop-blur-sm"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-1 rounded-lg border border-orange-500/30">
                      {entry.type}
                    </span>
                    <span className="text-xs text-gray-500">
                      {entry.timestamp}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-gray-200">
                    {entry.conversion}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryPanel;
