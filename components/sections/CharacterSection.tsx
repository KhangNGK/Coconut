import React, { useState } from 'react';
import type { Character } from '../../types';
import { Card } from '../ui/Card';

interface CharacterSectionProps {
  data: Character[];
}

const ChevronIcon = ({ isOpen }: { isOpen: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 transform text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

export const CharacterSection: React.FC<CharacterSectionProps> = ({ data }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <h2 className="text-3xl font-bold text-gray-200">Nhân Vật (Characters)</h2>

      {!data || data.length === 0 ? (
        <div className="flex-grow flex items-center justify-center">
            <Card className="text-center">
                <h3 className="text-xl font-semibold text-gray-300">Không có dữ liệu nhân vật (No Character Data)</h3>
                <p className="text-gray-400 mt-2">Vui lòng đến mục <span className="font-bold text-indigo-400">Tổng Quan (Dashboard)</span> để dán văn bản và phân tích.</p>
            </Card>
        </div>
      ) : (
        <div className="space-y-4 pb-6 overflow-y-auto">
          <h3 className="text-2xl font-semibold text-gray-300">Kết Quả Phân Tích (Analysis Results)</h3>
          <div className="space-y-3">
            {data.map((char, index) => (
              <div key={index} className="bg-gray-800/50 border border-gray-700/50 rounded-lg shadow-lg backdrop-blur-sm overflow-hidden transition-all duration-300">
                <button 
                  onClick={() => handleToggle(index)} 
                  className="w-full flex justify-between items-center p-4 text-left hover:bg-gray-700/30 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  aria-expanded={openIndex === index}
                >
                  <div className="flex items-center">
                    <img src={`https://picsum.photos/seed/${encodeURIComponent(char.name)}/40/40`} alt={char.name} className="w-10 h-10 rounded-full mr-4 border-2 border-indigo-400" />
                    <div>
                      <h4 className="text-xl font-bold text-indigo-300">{char.name}</h4>
                      <p className="text-gray-400 text-sm">Cảnh Giới: <span className="text-yellow-300 font-semibold">{char.realm}</span></p>
                    </div>
                  </div>
                  <ChevronIcon isOpen={openIndex === index} />
                </button>
                {openIndex === index && (
                  <div className="p-4 border-t border-gray-700/50 animate-fade-in-down">
                    <p className="text-gray-400 mb-4">Tuổi: {char.age}</p>
                    <InfoItem label="Tính Cách" value={char.personality} />
                    <InfoItem label="Bối Cảnh" value={char.background} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const InfoItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="mt-2">
    <p className="font-semibold text-gray-400">{label}:</p>
    <p className="text-gray-300 leading-relaxed">{value}</p>
  </div>
);
