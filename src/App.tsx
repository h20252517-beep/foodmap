import { useState, useEffect } from "react";
import { Restaurant, RecommendationParams } from "./types";
import { getRestaurantRecommendations } from "./services/geminiService";
import { RestaurantCard } from "./components/RestaurantCard";
import { SearchFilters } from "./components/SearchFilters";
import { Skeleton } from "./components/ui/skeleton";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner";
import { motion, AnimatePresence } from "motion/react";
import { UtensilsCrossed, Sparkles, ChefHat } from "lucide-react";

export default function App() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (params: RecommendationParams) => {
    setIsLoading(true);
    setHasSearched(true);
    try {
      const results = await getRestaurantRecommendations(params);
      setRestaurants(results);
      if (results.length === 0) {
        toast.error("검색 결과가 없습니다. 다른 조건으로 시도해보세요.");
      } else {
        toast.success(`${results.length}개의 맛집을 찾았습니다!`);
      }
    } catch (error) {
      toast.error("맛집을 불러오는 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  // Initial recommendation
  useEffect(() => {
    handleSearch({});
  }, []);

  return (
    <div className="min-h-screen bg-background selection:bg-primary/20">
      <Toaster position="top-center" richColors />
      
      {/* Hero Section */}
      <header className="relative pt-20 pb-32 px-6 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-40">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-200/20 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-6xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 text-primary border border-primary/10 mb-4"
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-widest">AI-Powered Discovery</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-serif font-bold text-gray-900 tracking-tight leading-[0.9]"
          >
            맛있는 <span className="text-primary italic">발견</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-gray-500 text-lg md:text-xl font-medium"
          >
            당신의 취향과 기분에 맞는 최적의 맛집을 AI가 추천해드립니다.<br />
            오늘의 특별한 한 끼를 시작해보세요.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="pt-8"
          >
            <SearchFilters onSearch={handleSearch} isLoading={isLoading} />
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 pb-24">
        <div className="flex items-center justify-between mb-12">
          <div className="space-y-1">
            <h2 className="text-3xl font-serif font-bold text-gray-900 flex items-center gap-3">
              <ChefHat className="w-8 h-8 text-primary" />
              오늘의 추천 맛집
            </h2>
            <p className="text-gray-400 text-sm font-medium">AI가 엄선한 당신을 위한 리스트</p>
          </div>
          <div className="hidden md:block h-px flex-1 mx-8 bg-gray-100" />
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">
            {restaurants.length} Results
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {isLoading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <div key={`skeleton-${i}`} className="space-y-4">
                  <Skeleton className="aspect-video w-full rounded-3xl" />
                  <div className="space-y-2">
                    <Skeleton className="h-8 w-2/3 rounded-lg" />
                    <Skeleton className="h-4 w-full rounded-lg" />
                    <Skeleton className="h-4 w-1/2 rounded-lg" />
                  </div>
                </div>
              ))
            ) : restaurants.length > 0 ? (
              restaurants.map((restaurant) => (
                <div key={restaurant.id}>
                  <RestaurantCard restaurant={restaurant} />
                </div>
              ))
            ) : hasSearched && (
              <div className="col-span-full py-20 text-center space-y-4">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                  <UtensilsCrossed className="w-10 h-10 text-gray-300" />
                </div>
                <h3 className="text-xl font-serif font-bold text-gray-900">검색 결과가 없습니다</h3>
                <p className="text-gray-400">다른 키워드나 필터로 다시 검색해보세요.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-12 px-6 bg-white/50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <UtensilsCrossed className="w-5 h-5 text-white" />
            </div>
            <span className="font-serif font-bold text-xl">맛있는 발견</span>
          </div>
          
          <div className="flex gap-8 text-xs font-bold text-gray-400 uppercase tracking-widest">
            <a href="#" className="hover:text-primary transition-colors">About</a>
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>

          <p className="text-xs text-gray-400 font-medium">
            © 2026 Tasty Discovery. Powered by Gemini AI.
          </p>
        </div>
      </footer>
    </div>
  );
}
