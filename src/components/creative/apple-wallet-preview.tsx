"use client";

import React from 'react';

interface SelectedElement {
  type: 'row' | 'zone' | 'table' | 'stage';
  rowLetter?: string;
  seatsPerRow?: number;
  name: string;
  seats?: number;
  id: string;
}

interface AppleWalletPreviewProps {
  eventName?: string;
  venue?: string;
  date?: string;
  time?: string;
  seatInfo?: string;
  qrCode?: string;
  selectedElement?: SelectedElement;
}

export function AppleWalletPreview({
  eventName = "Evento Premium",
  venue = "Venue Principal",
  date = "Sáb 25 Dic",
  time = "8:00 PM",
  seatInfo = "General",
  selectedElement
}: AppleWalletPreviewProps) {

  // Dynamic content based on selected element
  const getDynamicSeatInfo = (): string => {
    if (!selectedElement) return seatInfo;

    switch (selectedElement.type) {
      case 'row':
        return `Fila ${selectedElement.rowLetter || 'A'} - Asientos 1-${selectedElement.seatsPerRow || 10}`;
      case 'zone':
        return `${selectedElement.name} - Acceso General`;
      case 'table':
        return `${selectedElement.name} - ${selectedElement.seats || 8} personas`;
      case 'stage':
        return `Vista al ${selectedElement.name}`;
      default:
        return seatInfo;
    }
  };

  const getElementColor = (): string => {
    if (!selectedElement) return 'from-blue-500 to-purple-600';

    switch (selectedElement.type) {
      case 'row': 
        return 'from-green-500 to-emerald-600';
      case 'zone': 
        return 'from-blue-500 to-blue-600';
      case 'table': 
        return 'from-purple-500 to-purple-600';
      case 'stage': 
        return 'from-yellow-500 to-orange-600';
      default: 
        return 'from-blue-500 to-purple-600';
    }
  };

  const getElementIcon = (): string => {
    if (!selectedElement) return '🎵';

    switch (selectedElement.type) {
      case 'row': 
        return '📏';
      case 'zone': 
        return '🏟️';
      case 'table': 
        return '🪑';
      case 'stage': 
        return '🎭';
      default: 
        return '🎵';
    }
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      {/* Apple Wallet Card */}
      <div className="relative bg-gradient-to-br from-slate-800 via-slate-900 to-black border border-white/10 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-xl">

        {/* Header Section */}
        <div className="relative p-4 pb-3 border-b border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 bg-gradient-to-br ${getElementColor()} rounded-lg flex items-center justify-center shadow-lg`}>
                <span className="text-white text-sm font-bold">
                  {getElementIcon()}
                </span>
              </div>
              <div>
                <div className="text-white/60 text-xs uppercase tracking-wide">Ticket</div>
                <div className="text-white font-medium text-sm">Hunt Tickets</div>
              </div>
            </div>
            <div className="text-white/40 text-xs font-mono">
              Wallet
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-4 space-y-4">

          {/* Event Title */}
          <div className="text-center">
            <h2 className="text-white font-bold text-lg mb-1 leading-tight">{eventName}</h2>
            <div className="text-white/70 text-sm flex items-center justify-center gap-2">
              <span>📅 {date}</span>
              <span>•</span>
              <span>🕐 {time}</span>
            </div>
          </div>

          {/* Venue Info */}
          <div className="text-center py-3 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm">
            <div className="text-white/60 text-xs uppercase tracking-wide mb-1">Venue</div>
            <div className="text-white font-medium text-sm">{venue}</div>
          </div>

          {/* Seat Information */}
          <div className="text-center py-2">
            <div className="text-white/60 text-xs uppercase tracking-wide mb-1">Seat Details</div>
            <div className="text-white font-bold text-base leading-tight">{getDynamicSeatInfo()}</div>
          </div>

          {/* QR Code Section */}
          <div className="flex justify-center py-3">
            <div className="relative">
              <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center border-2 border-white/20 shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-br from-slate-800 to-black rounded grid grid-cols-8 gap-[1px] p-1">
                  {/* QR Code Pattern */}
                  {Array.from({ length: 64 }).map((_, i) => {
                    // Create a more realistic QR pattern
                    const isCorner = (i < 9 && i % 8 < 3) ||
                                   (i > 55 && i % 8 < 3) ||
                                   (i < 9 && i % 8 > 4) ||
                                   (i > 40 && i < 48 && i % 8 > 4 && i % 8 < 8);
                    const isEdge = i % 8 === 0 || i % 8 === 7 || i < 8 || i > 55;
                    const shouldFill = isCorner || isEdge || Math.random() > 0.6;

                    return (
                      <div
                        key={i}
                        className={`rounded-[1px] ${
                          shouldFill ? 'bg-black' : 'bg-white'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
              {/* QR Scanning Animation */}
              <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-blue-500/20 to-transparent animate-pulse"></div>
            </div>
          </div>

          {/* Event ID */}
          <div className="text-center">
            <div className="text-white/40 text-xs font-mono">
              ID: {selectedElement?.id.toUpperCase() || 'EVT-2024-001'}
            </div>
          </div>
        </div>

        {/* Bottom Barcode Strip */}
        <div className="border-t border-white/10 px-4 py-3 bg-black/30 backdrop-blur-sm">
          <div className="flex justify-center">
            <div className="flex gap-[1px] items-end h-6">
              {Array.from({ length: 45 }).map((_, i) => {
                // Create barcode pattern
                const heights = [12, 8, 16, 10, 14, 6, 18, 12, 8, 16];
                const height = heights[i % heights.length];

                return (
                  <div
                    key={i}
                    className="bg-white/80 w-[1.5px]"
                    style={{ height: `${height}px` }}
                  />
                );
              })}
            </div>
          </div>
          <div className="text-center mt-2">
            <div className="text-white/30 text-xs font-mono tracking-wider">
              {selectedElement?.id || 'HT2024001234567890'}
            </div>
          </div>
        </div>

        {/* Apple Wallet Characteristic Elements */}
        <div className="absolute top-0 right-0 w-6 h-6 overflow-hidden">
          <div className="absolute top-1 right-1 w-3 h-3 bg-white/5 rounded-full"></div>
          <div className="absolute top-2 right-2 w-1 h-1 bg-white/10 rounded-full"></div>
        </div>

        {/* Subtle Inner Glow */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none"></div>
      </div>

      {/* Helper Text */}
      <div className="text-center mt-3">
        <div className="text-white/40 text-xs">
          Preview - Apple Wallet Pass
        </div>
        {selectedElement && (
          <div className="text-white/30 text-xs mt-1">
            Showing: {selectedElement.type} • {selectedElement.name}
          </div>
        )}
      </div>
    </div>
  );
}