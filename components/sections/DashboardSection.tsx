import React from 'react';
import { Spinner } from '../ui/Spinner';
import { Card } from '../ui/Card';

interface DashboardSectionProps {
  inputText: string;
  setInputText: (text: string) => void;
  onAnalyze: (text: string) => Promise<void>;
  isLoading: boolean;
  error: string | null;
  results: {
    map: number;
    characters: number;
    factions: number;
    realms: number;
  };
  isApiKeySet: boolean;
}

export const DashboardSection: React.FC<DashboardSectionProps> = ({ inputText, setInputText, onAnalyze, isLoading, error, results, isApiKeySet }) => {
  const handleAnalyzeClick = () => {
    onAnalyze(inputText);
  };

  const safeResults = results || { map: 0, characters: 0, factions: 0, realms: 0 };
  const hasResults = safeResults.map > 0 || safeResults.characters > 0 || safeResults.factions > 0 || safeResults.realms > 0;

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div>
        <h2 className="text-3xl font-bold text-gray-200">Tổng Quan (Dashboard)</h2>
        <p className="text-gray-400 mt-1">
          Đây là trung tâm chỉ huy của bạn. Dán đoạn văn bản từ tiểu thuyết vào đây để AI phân tích và tự động xây dựng thế giới của bạn.
        </p>
      </div>
      
      <div className="flex-grow flex flex-col">
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Dán toàn bộ văn bản của bạn tại đây để phân tích tất cả các mục cùng một lúc..."
          className="w-full flex-grow p-4 bg-gray-950/70 border border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition text-gray-200 resize-none"
          aria-label="Vùng nhập văn bản để phân tích"
        />
        <div className="mt-4 flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={handleAnalyzeClick}
            disabled={isLoading || !inputText.trim() || !isApiKeySet}
            className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors w-full sm:w-auto flex-shrink-0"
          >
            {isLoading ? <Spinner /> : 'Phân Tích (Analyze)'}
          </button>
           {!isApiKeySet && (
            <div className="text-yellow-400 bg-yellow-900/40 p-2 rounded-lg text-sm text-center sm:text-left">
              Vui lòng thiết lập Gemini API Key trong phần <span className="font-bold">Cài đặt</span> (biểu tượng bánh răng ⚙️) ở thanh bên.
            </div>
          )}
        </div>
      </div>

      {error && <div className="text-red-400 bg-red-900/50 p-3 rounded-lg">{error}</div>}

      {hasResults && !isLoading && (
        <div className="pb-6">
          <div className="flex items-center mb-4">
            <h3 className="text-2xl font-semibold text-gray-300">Tóm Tắt Kết Quả (Analysis Summary)</h3>
            <div className="relative group ml-3">
                <button 
                    onClick={handleAnalyzeClick}
                    disabled={isLoading || !inputText.trim() || !isApiKeySet}
                    className="p-1 rounded-full text-gray-400 hover:bg-gray-700/50 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Phân tích lại"
                >
                    <RefreshIcon />
                </button>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    Phân tích lại văn bản hiện tại
                </div>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <ResultStat label="Khu Vực (Regions)" value={safeResults.map} />
            <ResultStat label="Nhân Vật (Characters)" value={safeResults.characters} />
            <ResultStat label="Thế Lực (Factions)" value={safeResults.factions} />
            <ResultStat label="Cảnh Giới (Realms)" value={safeResults.realms} />
          </div>
        </div>
      )}
    </div>
  );
};

const ResultStat: React.FC<{label: string; value: number}> = ({ label, value }) => (
    <Card className="text-center">
        <p className="text-3xl font-bold text-indigo-300">{value}</p>
        <p className="text-gray-400 text-sm">{label}</p>
    </Card>
);

const RefreshIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M20 20v-5h-5M4 4l1.5 1.5A9 9 0 0121.5 13M20 20l-1.5-1.5A9 9 0 012.5 11" />
    </svg>
);
