import React, { useState } from 'react';
import type { AnalysisSession } from '../types';

type View = 'dashboard' | 'map' | 'characters' | 'factions' | 'realms';

interface SidebarProps {
  activeView: View;
  setActiveView: (view: View) => void;
  history: AnalysisSession[];
  activeSessionId: number | null;
  onSelectSession: (id: number) => void;
  onDeleteSession: (id: number) => void;
  onApiKeySave: (key: string) => void;
}

const HomeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
);
const MapIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13v-6m0-6V4a1 1 0 011.447-.894L15 6m-6 4h.01M15 6v12m0-12l5.447 2.724A1 1 0 0121 8.618v10.764a1 1 0 01-1.447.894L15 18m-6-4h.01" />
  </svg>
);
const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);
const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.944A12.02 12.02 0 0012 22.056a12.02 12.02 0 009-1.112A11.955 11.955 0 0121 12c0-2.02-.537-3.94-1.492-5.592l-2.896 2.896" />
  </svg>
);
const BarChartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
);
const SettingsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);
const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);

export const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, history, activeSessionId, onSelectSession, onDeleteSession, onApiKeySave }) => {
  const navItems: { id: View; label: string; englishLabel: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Tổng Quan', englishLabel: 'Dashboard', icon: <HomeIcon /> },
    { id: 'map', label: 'Bản Đồ', englishLabel: 'Map', icon: <MapIcon /> },
    { id: 'characters', label: 'Nhân Vật', englishLabel: 'Characters', icon: <UserIcon /> },
    { id: 'factions', label: 'Thế Lực', englishLabel: 'Factions', icon: <ShieldIcon /> },
    { id: 'realms', label: 'Cảnh Giới', englishLabel: 'Realms', icon: <BarChartIcon /> },
  ];

  const [showApiInput, setShowApiInput] = useState(false);
  const [localApiKey, setLocalApiKey] = useState('');

  const handleSaveClick = () => {
    onApiKeySave(localApiKey);
    setShowApiInput(false);
  };

  return (
    <nav className="w-72 bg-gray-950/50 border-r border-gray-800 flex flex-col p-4">
      <div className="mb-10 p-4">
        <h1 className="text-2xl font-bold text-indigo-400">Xây Dựng Thế Giới</h1>
        <p className="text-sm text-gray-500">Trợ Lý Tiểu Thuyết / Novel Assistant</p>
      </div>
      <div className="flex-grow">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActiveView(item.id)}
                className={`flex items-center w-full p-3 rounded-lg transition-all duration-200 ease-in-out text-left
                  ${
                    activeView === item.id
                      ? 'bg-indigo-500/20 text-indigo-300 shadow-lg'
                      : 'text-gray-400 hover:bg-gray-800/60 hover:text-gray-200'
                  }`}
              >
                <span className="mr-4">{item.icon}</span>
                <span className="font-medium">{item.label} <span className="text-gray-500 font-normal text-xs">({item.englishLabel})</span></span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex-shrink-0 flex flex-col space-y-2">
        <div className="pt-4 border-t border-gray-800">
          <h2 className="px-4 text-sm font-semibold text-gray-500 uppercase tracking-wider">Lịch Sử Phân Tích</h2>
          <ul className="mt-2 space-y-1 max-h-40 overflow-y-auto pr-2">
            {history.length > 0 ? (
              [...history].reverse().map(session => (
                <li key={session.id}>
                  <button
                    onClick={() => onSelectSession(session.id)}
                    className={`w-full text-left p-2 rounded-md group flex justify-between items-center transition-colors ${
                      activeSessionId === session.id ? 'bg-indigo-500/10 text-indigo-300' : 'text-gray-400 hover:bg-gray-800/60'
                    }`}
                  >
                    <span className="text-sm truncate">{session.timestamp}</span>
                    <button
                      onClick={(e) => { e.stopPropagation(); onDeleteSession(session.id); }}
                      className="p-1 rounded-full opacity-0 group-hover:opacity-100 hover:bg-red-500/20 text-red-400 flex-shrink-0"
                      aria-label="Xóa phiên"
                    >
                      <TrashIcon />
                    </button>
                  </button>
                </li>
              ))
            ) : (
              <p className="px-4 text-xs text-gray-500 italic">Chưa có lịch sử.</p>
            )}
          </ul>
        </div>

        <div className="pt-4 border-t border-gray-800">
          { showApiInput ? (
              <div className="p-2 space-y-2 animate-fade-in-down">
                  <label htmlFor="api-key-input" className="text-sm font-semibold text-gray-400">Gemini API Key</label>
                  <p className="text-xs text-gray-500">Key của bạn được lưu cục bộ trên trình duyệt.</p>
                  <input
                      id="api-key-input"
                      type="password"
                      value={localApiKey}
                      onChange={(e) => setLocalApiKey(e.target.value)}
                      className="w-full p-2 bg-gray-950/70 border border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none text-gray-200"
                      placeholder="Dán API Key của bạn vào đây"
                      aria-label="Gemini API Key Input"
                  />
                  <div className="flex gap-2">
                    <button onClick={() => setShowApiInput(false)} className="w-full px-4 py-2 bg-gray-700/50 text-white font-semibold rounded-lg hover:bg-gray-700 transition-colors">Hủy</button>
                    <button onClick={handleSaveClick} className="w-full px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 disabled:bg-gray-600 transition-colors">Lưu Key</button>
                  </div>
              </div>
          ) : (
              <button
                  onClick={() => setShowApiInput(true)}
                  className="flex items-center w-full p-3 rounded-lg transition-all duration-200 ease-in-out text-left text-gray-400 hover:bg-gray-800/60 hover:text-gray-200"
              >
                  <span className="mr-4"><SettingsIcon /></span>
                  <span className="font-medium">Cài đặt API Key</span>
              </button>
          )}
        </div>
      </div>
    </nav>
  );
};
