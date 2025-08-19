import React, { useState } from 'react';
import type { Faction } from '../../types';
import { Card } from '../ui/Card';

interface FactionSectionProps {
  data: Faction[];
}

const ChevronIcon = ({ isOpen }: { isOpen: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 transform text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);


export const FactionSection: React.FC<FactionSectionProps> = ({ data }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <h2 className="text-3xl font-bold text-gray-200">Thế Lực (Factions)</h2>
      
      {!data || data.length === 0 ? (
        <div className="flex-grow flex items-center justify-center">
            <Card className="text-center">
                <h3 className="text-xl font-semibold text-gray-300">Không có dữ liệu thế lực (No Faction Data)</h3>
                <p className="text-gray-400 mt-2">Vui lòng đến mục <span className="font-bold text-indigo-400">Tổng Quan (Dashboard)</span> để dán văn bản và phân tích.</p>
            </Card>
        </div>
      ) : (
        <div className="space-y-4 pb-6 overflow-y-auto">
          <h3 className="text-2xl font-semibold text-gray-300">Kết Quả Phân Tích (Analysis Results)</h3>
          <div className="space-y-3">
            {data.map((faction, index) => (
              <div key={index} className="bg-gray-800/50 border border-gray-700/50 rounded-lg shadow-lg backdrop-blur-sm overflow-hidden transition-all duration-300">
                <button 
                  onClick={() => handleToggle(index)}
                  className="w-full flex justify-between items-center p-4 text-left hover:bg-gray-700/30 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  aria-expanded={openIndex === index}
                  >
                  <div>
                    <h4 className="text-2xl font-bold text-indigo-300">{faction.name}</h4>
                    <p className="text-sm text-gray-400 mt-1">Địa Điểm: {faction.location}</p>
                  </div>
                  <ChevronIcon isOpen={openIndex === index} />
                </button>
                
                {openIndex === index && (
                    <div className="p-4 border-t border-gray-700/50 animate-fade-in-down">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <InfoItem label="Kinh Doanh" value={faction.business} />
                                <InfoItem label="Tài Nguyên" value={faction.resources} />
                                <InfoItem label="Hành Động Hiện Tại" value={faction.currentActions} />
                            </div>
                            <div>
                                <InfoList label="Đồng Minh" items={faction.allies || []} color="green" />
                                <InfoList label="Kẻ Thù" items={faction.enemies || []} color="red" />
                            </div>
                        </div>
                        
                        <div className="mt-4">
                            <p className="font-semibold text-gray-400">Phân Bố Cảnh Giới:</p>
                            <ul className="list-disc list-inside text-gray-300 space-y-1 mt-2">
                                {(faction.realmDistribution || []).map((dist, i) => (
                                    <li key={i}>{dist.realm}: <span className="font-bold text-white">{dist.count != null ? dist.count.toLocaleString() : 'N/A'}</span></li>
                                ))}
                            </ul>
                        </div>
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
    <div className="mb-3">
      <p className="font-semibold text-gray-400">{label}:</p>
      <p className="text-gray-300">{value}</p>
    </div>
);
  
const InfoList: React.FC<{ label: string; items: string[], color: 'green' | 'red' }> = ({ label, items, color }) => {
    const colorClasses = {
        green: 'bg-green-800/50 text-green-300',
        red: 'bg-red-800/50 text-red-300',
    };
    return (
        <div className="mb-3">
          <p className="font-semibold text-gray-400">{label}:</p>
          <div className="flex flex-wrap gap-2 mt-1">
            {items.map((item, i) => (
              <span key={i} className={`text-xs font-medium px-2.5 py-1 rounded-full ${colorClasses[color]}`}>{item}</span>
            ))}
          </div>
        </div>
    );
};
