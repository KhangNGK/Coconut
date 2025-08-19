import React, { useState } from 'react';
import type { MapRegion } from '../../types';
import { Card } from '../ui/Card';

interface MapSectionProps {
  data: MapRegion[];
}

const ChevronIcon = ({ isOpen }: { isOpen: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 transform text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

export const MapSection: React.FC<MapSectionProps> = ({ data }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <h2 className="text-3xl font-bold text-gray-200">Bản Đồ (Map)</h2>
      
      {!data || data.length === 0 ? (
        <div className="flex-grow flex items-center justify-center">
            <Card className="text-center">
                <h3 className="text-xl font-semibold text-gray-300">Không có dữ liệu bản đồ (No Map Data)</h3>
                <p className="text-gray-400 mt-2">Vui lòng đến mục <span className="font-bold text-indigo-400">Tổng Quan (Dashboard)</span> để dán văn bản và phân tích.</p>
            </Card>
        </div>
      ) : (
        <div className="space-y-4 pb-6 overflow-y-auto">
          <h3 className="text-2xl font-semibold text-gray-300">Kết Quả Phân Tích (Analysis Results)</h3>
          <div className="space-y-3">
            {data.map((region, index) => (
              <div key={index} className="bg-gray-800/50 border border-gray-700/50 rounded-lg shadow-lg backdrop-blur-sm overflow-hidden transition-all duration-300">
                <button 
                  onClick={() => handleToggle(index)} 
                  className="w-full flex justify-between items-center p-4 text-left hover:bg-gray-700/30 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  aria-expanded={openIndex === index}
                >
                  <h4 className="text-xl font-bold text-indigo-300">{region.name}</h4>
                  <ChevronIcon isOpen={openIndex === index} />
                </button>
                {openIndex === index && (
                  <div className="p-4 border-t border-gray-700/50 animate-fade-in-down">
                    <img src={`https://picsum.photos/seed/${encodeURIComponent(region.name)}/600/300`} alt={region.imageDescription} className="rounded-lg mb-4 object-cover w-full h-48" />
                    <p className="text-sm text-gray-400 italic mb-4">{region.imageDescription}</p>
                    <InfoItem label="Trung Tâm Thành Phố" value={region.cityCenter} />
                    <InfoItem label="Người Bảo Hộ" value={region.guardian} />
                    <InfoItem label="Dân Số" value={region.population != null ? region.population.toLocaleString() : 'N/A'} />
                    <InfoItem label="Phàm Nhân" value={region.mortalCount != null ? region.mortalCount.toLocaleString() : 'N/A'} />
                    <InfoList label="Thế Lực" items={region.factions || []} />
                    <InfoList label="Cảnh Giới Hiện Có" items={region.presentRealms || []} />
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

const InfoItem: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
  <p className="text-gray-300 mb-1"><span className="font-semibold text-gray-400">{label}:</span> {value}</p>
);

const InfoList: React.FC<{ label: string; items: string[] }> = ({ label, items }) => (
  <div>
    <p className="font-semibold text-gray-400 mt-2">{label}:</p>
    <div className="flex flex-wrap gap-2 mt-1">
      {items.map((item, i) => (
        <span key={i} className="bg-gray-700 text-indigo-200 text-xs font-medium px-2.5 py-1 rounded-full">{item}</span>
      ))}
    </div>
  </div>
);
