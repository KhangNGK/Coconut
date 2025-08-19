import React, { useState, useCallback, useEffect } from 'react';
import type { MapRegion, Character, Faction, AnalysisSession } from './types';
import { Sidebar } from './components/Sidebar';
import { DashboardSection } from './components/sections/DashboardSection';
import { MapSection } from './components/sections/MapSection';
import { CharacterSection } from './components/sections/CharacterSection';
import { FactionSection } from './components/sections/FactionSection';
import { RealmSection } from './components/sections/RealmSection';
import { analyzeMapInfo, analyzeCharacterInfo, analyzeFactionInfo, analyzeRealms, initializeAi, isAiInitialized } from './services/geminiService';


type View = 'dashboard' | 'map' | 'characters' | 'factions' | 'realms';

const sampleText = `Tại Hắc Phong Thành, một vùng đất cằn cỗi nằm ở phía nam Lạc Vân Sơn, gia tộc họ Lý đang phải đối mặt với nhiều thách thức. Người đứng đầu là Lý Phù Trần, một tu sĩ Tam Giai đã 50 tuổi, tính tình trầm ổn. Con trai ông là Lý Vân Tiêu, 18 tuổi, mới chỉ là Nhất Giai nhưng lại có tư chất hơn người, nền tảng là một thiếu niên nhiệt huyết. Hắc Phong Thành có dân số khoảng 10 vạn người, trong đó 9 vạn là phàm nhân. Gia tộc họ Lý có khoảng 500 người, trong đó có 2 vị Tam Giai, 10 vị Nhị Giai và số còn lại là Nhất Giai. Họ kinh doanh chủ yếu là linh thảo và khoáng thạch. Kẻ thù của họ là gia tộc họ Triệu ở thành bên cạnh, một thế lực cũng không hề yếu kém. Đồng minh của họ Lý là Vạn Bảo Các, một tổ chức thương mại lớn. Hiện tại, họ đang cố gắng bảo vệ mỏ linh thạch mới phát hiện khỏi sự dòm ngó của nhà Triệu. Cảnh giới tu luyện ở đây được chia thành Nhất Giai, Nhị Giai, Tam Giai, Tứ Giai và Ngũ Giai.`;

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');
  
  const [analysisHistory, setAnalysisHistory] = useState<AnalysisSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<number | null>(null);
  const [inputText, setInputText] = useState(sampleText);
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [apiKey, setApiKey] = useState<string>('');

  useEffect(() => {
    try {
      const savedKey = localStorage.getItem('gemini-api-key');
      if (savedKey) {
        handleApiKeySave(savedKey);
      }

      const savedHistory = localStorage.getItem('novel-world-builder-history');
      if (savedHistory) {
        const parsedHistory: AnalysisSession[] = JSON.parse(savedHistory);
        setAnalysisHistory(parsedHistory);
        if (parsedHistory.length > 0) {
          const latestSession = parsedHistory[parsedHistory.length - 1];
          setActiveSessionId(latestSession.id);
          setInputText(latestSession.inputText);
        }
      }
    } catch (error) {
      console.error("Failed to load from localStorage:", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('novel-world-builder-history', JSON.stringify(analysisHistory));
    } catch (error) {
      console.error("Failed to save history to localStorage:", error);
    }
  }, [analysisHistory]);

  const handleApiKeySave = useCallback((newKey: string) => {
    try {
      initializeAi(newKey);
      setApiKey(newKey);
      localStorage.setItem('gemini-api-key', newKey);
      setAnalysisError(null); 
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'API Key không hợp lệ.';
      setAnalysisError(errorMessage);
      console.error(error);
    }
  }, []);

  const handleAnalyzeAll = useCallback(async (text: string) => {
    if (!isAiInitialized()) {
        setAnalysisError("API Key chưa được thiết lập. Vui lòng vào phần Cài đặt để thêm key.");
        return;
    }
    if (!text.trim()) return;
    setIsAnalyzing(true);
    setAnalysisError(null);

    try {
      const [mapResult, charResult, factionResult, realmResult] = await Promise.all([
        analyzeMapInfo(text).catch(e => { console.error("Map analysis failed:", e); return null; }),
        analyzeCharacterInfo(text).catch(e => { console.error("Character analysis failed:", e); return null; }),
        analyzeFactionInfo(text).catch(e => { console.error("Faction analysis failed:", e); return null; }),
        analyzeRealms(text).catch(e => { console.error("Realm analysis failed:", e); return null; })
      ]);

      const newSession: AnalysisSession = {
        id: Date.now(),
        timestamp: new Date().toLocaleString('vi-VN'),
        inputText: text,
        mapData: mapResult || [],
        characterData: charResult || [],
        factionData: factionResult || [],
        realmData: realmResult || [],
      };
      
      setAnalysisHistory(prev => [...prev, newSession]);
      setActiveSessionId(newSession.id);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Đã xảy ra lỗi không xác định trong quá trình phân tích.';
      setAnalysisError(errorMessage);
      console.error("Overall analysis error:", err);
    } finally {
      setIsAnalyzing(false);
    }
  }, []);
  
  const handleSelectSession = useCallback((id: number) => {
    const session = analysisHistory.find(s => s.id === id);
    if (session) {
      setActiveSessionId(id);
      setInputText(session.inputText);
      setActiveView('dashboard');
    }
  }, [analysisHistory]);

  const handleDeleteSession = useCallback((id: number) => {
    setAnalysisHistory(prev => prev.filter(s => s.id !== id));
    if (activeSessionId === id) {
      setActiveSessionId(null);
      setInputText(sampleText);
    }
  }, [activeSessionId]);

  const activeSession = analysisHistory.find(s => s.id === activeSessionId);

  const renderContent = useCallback(() => {
    const resultsSummary = activeSession ? {
      map: activeSession.mapData.length,
      characters: activeSession.characterData.length,
      factions: activeSession.factionData.length,
      realms: activeSession.realmData.length,
    } : { map: 0, characters: 0, factions: 0, realms: 0 };

    switch (activeView) {
      case 'dashboard':
        return <DashboardSection 
                  inputText={inputText}
                  setInputText={setInputText}
                  onAnalyze={handleAnalyzeAll} 
                  isLoading={isAnalyzing} 
                  error={analysisError} 
                  results={resultsSummary} 
                  isApiKeySet={isAiInitialized()}
                />;
      case 'map':
        return <MapSection data={activeSession?.mapData || []} />;
      case 'characters':
        return <CharacterSection data={activeSession?.characterData || []} />;
      case 'factions':
        return <FactionSection data={activeSession?.factionData || []} />;
      case 'realms':
        return <RealmSection data={activeSession?.realmData || []} />;
      default:
        return <DashboardSection 
                  inputText={inputText}
                  setInputText={setInputText}
                  onAnalyze={handleAnalyzeAll} 
                  isLoading={isAnalyzing} 
                  error={analysisError} 
                  results={resultsSummary} 
                  isApiKeySet={isAiInitialized()}
                />;
    }
  }, [activeView, isAnalyzing, analysisError, activeSession, inputText, handleAnalyzeAll, apiKey]);

  return (
    <div className="flex h-screen bg-gray-900 font-sans">
      <Sidebar 
        activeView={activeView} 
        setActiveView={setActiveView}
        history={analysisHistory}
        activeSessionId={activeSessionId}
        onSelectSession={handleSelectSession}
        onDeleteSession={handleDeleteSession}
        onApiKeySave={handleApiKeySave}
      />
      <main className="flex-1 p-6 md:p-8 lg:p-10 overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
};


export default App;
