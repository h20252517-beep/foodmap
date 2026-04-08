import { Restaurant } from "../types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Star, MapPin, Utensils } from "lucide-react";
import { motion } from "motion/react";

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow bg-white rounded-3xl">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={restaurant.imageUrl}
            alt={restaurant.name}
            className="object-cover w-full h-full transition-transform duration-500 hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 right-4">
            <Badge className="bg-white/90 text-primary hover:bg-white border-none backdrop-blur-sm px-3 py-1 rounded-full font-medium">
              {restaurant.cuisine}
            </Badge>
          </div>
        </div>
        
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start">
            <CardTitle className="text-2xl font-serif font-bold text-gray-900">
              {restaurant.name}
            </CardTitle>
            <div className="flex items-center gap-1 text-amber-500">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-bold">{restaurant.rating}</span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-gray-500 text-sm">
            <MapPin className="w-3 h-3" />
            <span className="truncate">{restaurant.address}</span>
          </div>
        </CardHeader>

        <CardContent className="pb-4">
          <p className="text-gray-600 text-sm line-clamp-2 mb-4 italic">
            "{restaurant.description}"
          </p>
          <div className="flex flex-wrap gap-2">
            {restaurant.mood.map((m) => (
              <Badge key={m} variant="secondary" className="bg-gray-100 text-gray-600 hover:bg-gray-200 border-none rounded-full px-2 py-0 text-[10px] uppercase tracking-wider font-semibold">
                {m}
              </Badge>
            ))}
          </div>
        </CardContent>

        <CardFooter className="pt-0 flex flex-col items-start gap-3 border-t border-gray-50 mt-2 p-6">
          <div className="w-full">
            <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-2">추천 메뉴</span>
            <div className="flex flex-wrap gap-2">
              {restaurant.recommendedMenu.map((menu) => (
                <div key={menu} className="flex items-center gap-1 text-xs text-primary font-medium bg-primary/5 px-2 py-1 rounded-lg">
                  <Utensils className="w-3 h-3" />
                  {menu}
                </div>
              ))}
            </div>
          </div>
          <div className="w-full flex justify-between items-center mt-2">
            <span className="text-sm font-serif italic text-gray-500">{restaurant.priceRange}</span>
            <button className="text-xs font-bold text-primary underline underline-offset-4 hover:opacity-80 transition-opacity">
              상세보기
            </button>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
