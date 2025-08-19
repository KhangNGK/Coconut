import React from 'react';
import { Card } from '../ui/Card';

interface RealmSectionProps {
  data: string[];
}

export const RealmSection: React.FC<RealmSectionProps> = ({ data }) => {
  return (
    <div className="space-y-6 h-full flex flex-col">
      <h2 className="text-3xl font-bold text-gray-200">Cảnh Giới (Realms)</h2>

      {!data || data.length === 0 ? (
        <div className="flex-grow flex items-center justify-center">
            <Card className="text-center">
                <h3 className="text-xl font-semibold text-gray-300">Không có dữ liệu cảnh giới (No Realm Data)</h3>
                <p className="text-gray-400 mt-2">Vui lòng đến mục <span className="font-bold text-indigo-400">Tổng Quan (Dashboard)</span> để dán văn bản và phân tích.</p>
            </Card>
        </div>
      ) : (
        <div className="space-y-4 pb-6">
          <h3 className="text-2xl font-semibold text-gray-300">Các Cảnh Giới Đã Trích Xuất (Extracted Realms)</h3>
          <Card>
            <div className="flex flex-wrap gap-3">
              {data.map((realm, index) => (
                <div key={index} className="flex items-center bg-gray-700/80 rounded-full px-4 py-2">
                   <div className="w-3 h-3 rounded-full bg-yellow-400 mr-3 shadow-lg shadow-yellow-500/50"></div>
                   <span className="font-semibold text-lg text-yellow-200">{realm}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};