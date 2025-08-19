import { GoogleGenAI, Type } from "@google/genai";
import type { MapRegion, Character, Faction } from '../types';

let ai: GoogleGenAI | null = null;

export const initializeAi = (apiKey: string) => {
    if (apiKey && apiKey.trim() !== '') {
        try {
            ai = new GoogleGenAI({ apiKey });
        } catch (error) {
            console.error("Failed to initialize GoogleGenAI:", error);
            ai = null;
            throw new Error("API Key không hợp lệ hoặc đã xảy ra lỗi khi khởi tạo.");
        }
    } else {
        ai = null;
    }
};

export const isAiInitialized = (): boolean => {
    return ai !== null;
}

const getAiInstance = (): GoogleGenAI => {
    if (!ai) {
        throw new Error("API Key chưa được thiết lập. Vui lòng thiết lập API Key trong thanh cài đặt.");
    }
    return ai;
}


const parseJsonResponse = <T,>(jsonString: string, sectionName: string): T | null => {
    try {
        const cleanedString = jsonString.replace(/^```json\s*|```$/g, '').trim();
        return JSON.parse(cleanedString) as T;
    } catch (error) {
        console.error(`Error parsing JSON for ${sectionName}:`, error);
        console.error("Received string:", jsonString);
        return null;
    }
};

export const analyzeMapInfo = async (text: string): Promise<MapRegion[] | null> => {
    const aiInstance = getAiInstance();
    try {
        const response = await aiInstance.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Phân tích đoạn văn bản sau và trích xuất thông tin về các khu vực địa lý. Đối với mỗi khu vực, hãy cung cấp tên, mô tả cho hình ảnh, trung tâm thành phố, người trấn giữ, dân số, các thế lực hiện diện, số lượng phàm nhân và danh sách các cảnh giới tu luyện được tìm thấy ở đó. Các cảnh giới có thể là Nhất Giai, Nhị Giai, Tam Giai, Tứ Giai, Ngũ Giai. Hãy đảm bảo tất cả các mô tả đều bằng tiếng Việt. \n\nVăn bản: "${text}"`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING },
                            imageDescription: { type: Type.STRING },
                            cityCenter: { type: Type.STRING },
                            guardian: { type: Type.STRING },
                            population: { type: Type.NUMBER },
                            factions: { type: Type.ARRAY, items: { type: Type.STRING } },
                            mortalCount: { type: Type.NUMBER },
                            presentRealms: { type: Type.ARRAY, items: { type: Type.STRING } },
                        },
                    },
                },
            },
        });
        return parseJsonResponse<MapRegion[]>(response.text, 'Map');
    } catch (error) {
        console.error("Error analyzing map info:", error);
        if (error instanceof Error && error.message.includes("API Key")) {
            throw error;
        }
        throw new Error("Không thể phân tích thông tin bản đồ từ văn bản.");
    }
};

export const analyzeCharacterInfo = async (text: string): Promise<Character[] | null> => {
    const aiInstance = getAiInstance();
    try {
        const response = await aiInstance.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Phân tích văn bản sau để xác định các nhân vật. Đối với mỗi nhân vật, hãy trích xuất tên, tuổi, bối cảnh, cảnh giới tu luyện và tính cách của họ. Hãy đảm bảo rằng tất cả các mô tả, đặc biệt là bối cảnh và tính cách, đều được viết bằng tiếng Việt. \n\nVăn bản: "${text}"`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING },
                            age: { type: Type.NUMBER },
                            background: { type: Type.STRING },
                            realm: { type: Type.STRING },
                            personality: { type: Type.STRING },
                        },
                    },
                },
            },
        });
        return parseJsonResponse<Character[]>(response.text, 'Character');
    } catch (error) {
        console.error("Error analyzing character info:", error);
        if (error instanceof Error && error.message.includes("API Key")) {
            throw error;
        }
        throw new Error("Không thể phân tích thông tin nhân vật từ văn bản.");
    }
};

export const analyzeFactionInfo = async (text: string): Promise<Faction[] | null> => {
    const aiInstance = getAiInstance();
    try {
        const response = await aiInstance.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Phân tích văn bản để tìm các thế lực (như gia tộc, tông môn hoặc thị tộc). Đối với mỗi thế lực, hãy cung cấp tên, thành viên chủ chốt, số lượng người hầu, số lượng thành viên theo cảnh giới, địa điểm, đồng minh, kẻ thù, hoạt động kinh doanh, phương pháp thu thập tài nguyên và các hành động hiện tại. Hãy đảm bảo tất cả các mô tả đều bằng tiếng Việt. \n\nVăn bản: "${text}"`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING },
                            members: { type: Type.ARRAY, items: { type: Type.STRING } },
                            servants: { type: Type.NUMBER },
                            realmDistribution: {
                                type: Type.ARRAY,
                                items: {
                                    type: Type.OBJECT,
                                    properties: {
                                        realm: { type: Type.STRING },
                                        count: { type: Type.NUMBER },
                                    },
                                },
                            },
                            location: { type: Type.STRING },
                            allies: { type: Type.ARRAY, items: { type: Type.STRING } },
                            enemies: { type: Type.ARRAY, items: { type: Type.STRING } },
                            business: { type: Type.STRING },
                            resources: { type: Type.STRING },
                            currentActions: { type: Type.STRING },
                        },
                    },
                },
            },
        });
        return parseJsonResponse<Faction[]>(response.text, 'Faction');
    } catch (error) {
        console.error("Error analyzing faction info:", error);
        if (error instanceof Error && error.message.includes("API Key")) {
            throw error;
        }
        throw new Error("Không thể phân tích thông tin thế lực từ văn bản.");
    }
};

export const analyzeRealms = async (text: string): Promise<string[] | null> => {
    const aiInstance = getAiInstance();
    try {
        const response = await aiInstance.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Trích xuất danh sách tất cả các tên cảnh giới tu luyện độc nhất được đề cập trong văn bản này. Chỉ cung cấp các tên trong một mảng chuỗi JSON đơn giản. \n\nVăn bản: "${text}"`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                },
            },
        });
        return parseJsonResponse<string[]>(response.text, 'Realm');
    } catch (error) {
        console.error("Error analyzing realms:", error);
        if (error instanceof Error && error.message.includes("API Key")) {
            throw error;
        }
        throw new Error("Không thể phân tích các cảnh giới từ văn bản.");
    }
};
