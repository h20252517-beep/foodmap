import { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Search, SlidersHorizontal, MapPin } from "lucide-react";
import { RecommendationParams } from "../types";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface SearchFiltersProps {
  onSearch: (params: RecommendationParams) => void;
  isLoading: boolean;
}

export function SearchFilters({ onSearch, isLoading }: SearchFiltersProps) {
  const [location, setLocation] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [mood, setMood] = useState("");

  const handleSearch = () => {
    onSearch({ location, cuisine, mood });
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4">
      <div className="flex flex-col md:flex-row gap-3 p-2 bg-white rounded-[2rem] shadow-xl border border-gray-100">
        <div className="flex-1 flex items-center px-4 gap-2">
          <MapPin className="w-5 h-5 text-primary/60" />
          <Input
            placeholder="어디로 갈까요? (예: 강남, 홍대, 제주)"
            className="border-none shadow-none focus-visible:ring-0 text-lg font-medium placeholder:text-gray-300"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
        </div>
        
        <div className="h-px md:h-8 md:w-px bg-gray-100 self-center" />

        <div className="flex gap-2 p-1">
          <Select value={cuisine} onValueChange={setCuisine}>
            <SelectTrigger className="w-[120px] border-none shadow-none focus:ring-0 font-medium text-gray-600">
              <SelectValue placeholder="음식 종류" />
            </SelectTrigger>
            <SelectContent className="rounded-2xl border-none shadow-xl">
              <SelectItem value="한식">한식</SelectItem>
              <SelectItem value="일식">일식</SelectItem>
              <SelectItem value="중식">중식</SelectItem>
              <SelectItem value="양식">양식</SelectItem>
              <SelectItem value="카페">카페</SelectItem>
            </SelectContent>
          </Select>

          <Select value={mood} onValueChange={setMood}>
            <SelectTrigger className="w-[120px] border-none shadow-none focus:ring-0 font-medium text-gray-600">
              <SelectValue placeholder="분위기" />
            </SelectTrigger>
            <SelectContent className="rounded-2xl border-none shadow-xl">
              <SelectItem value="데이트">데이트</SelectItem>
              <SelectItem value="회식">회식</SelectItem>
              <SelectItem value="혼밥">혼밥</SelectItem>
              <SelectItem value="가족모임">가족모임</SelectItem>
              <SelectItem value="인스타감성">인스타감성</SelectItem>
            </SelectContent>
          </Select>

          <Button 
            onClick={handleSearch} 
            disabled={isLoading}
            className="rounded-full px-8 bg-primary hover:bg-primary/90 text-white font-bold h-12 shadow-lg shadow-primary/20 transition-all active:scale-95"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Search className="w-4 h-4 mr-2" />
                검색
              </>
            )}
          </Button>
        </div>
      </div>
      
      <div className="flex justify-center gap-3">
        {["#조용한", "#활기찬", "#가성비", "#고급스러운", "#야경맛집"].map((tag) => (
          <button
            key={tag}
            onClick={() => {
              setMood(tag.replace("#", ""));
              onSearch({ location, cuisine, mood: tag.replace("#", "") });
            }}
            className="text-xs font-bold text-gray-400 hover:text-primary transition-colors px-3 py-1 rounded-full border border-gray-200 hover:border-primary/30"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}
