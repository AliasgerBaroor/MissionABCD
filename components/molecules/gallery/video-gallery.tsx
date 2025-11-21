"use client"

import { VideoCard } from "../VideoCard";
import thumb1 from "@/assets/video-thumb-1.jpg";
import thumb2 from "@/assets/video-thumb-2.jpg";
import thumb3 from "@/assets/video-thumb-3.jpg";
import thumb4 from "@/assets/video-thumb-4.jpg";
import thumb5 from "@/assets/video-thumb-5.jpg";
import thumb6 from "@/assets/video-thumb-6.jpg";
import { slugify } from "@/lib/utils";
import { useRouter } from "next/navigation";

const videos = [
  {
    id: 1,
    thumbnail: thumb1,
    title: "Complete React & TypeScript Course - Build Modern Web Apps",
    channelName: "Code Masters",
    views: "124K views",
    uploadedAt: "2 days ago",
    duration: "45:32",
  },
  {
    id: 2,
    thumbnail: thumb2,
    title: "Epic Gaming Montage - Best Moments of 2024",
    channelName: "Pro Gamer",
    views: "2.1M views",
    uploadedAt: "1 week ago",
    duration: "12:18",
  },
  {
    id: 3,
    thumbnail: thumb3,
    title: "Exploring the Most Beautiful Places on Earth",
    channelName: "Travel Diaries",
    views: "856K views",
    uploadedAt: "3 days ago",
    duration: "18:45",
  },
  {
    id: 4,
    thumbnail: thumb4,
    title: "5-Minute Gourmet Recipes Anyone Can Make",
    channelName: "Quick Bites",
    views: "534K views",
    uploadedAt: "5 days ago",
    duration: "8:22",
  },
  {
    id: 5,
    thumbnail: thumb5,
    title: "Ultimate Full Body Workout - No Equipment Needed",
    channelName: "Fit Life",
    views: "982K views",
    uploadedAt: "4 days ago",
    duration: "25:14",
  },
  {
    id: 6,
    thumbnail: thumb6,
    title: "Music Production Tutorial - Create Amazing Beats",
    channelName: "Beat Lab",
    views: "445K views",
    uploadedAt: "1 week ago",
    duration: "32:50",
  },
  {
    id: 7,
    thumbnail: thumb1,
    title: "Advanced JavaScript Patterns You Should Know",
    channelName: "Code Masters",
    views: "89K views",
    uploadedAt: "6 days ago",
    duration: "38:15",
  },
  {
    id: 8,
    thumbnail: thumb3,
    title: "Hidden Gems of Southeast Asia - Travel Guide",
    channelName: "Travel Diaries",
    views: "623K views",
    uploadedAt: "2 weeks ago",
    duration: "22:40",
  },
];

export function VideoGallery() {
  const router = useRouter();
  const handleVideoClick = (video: typeof videos[0]) => {
    const slug = slugify(video.title);
    router.push(`/watch/${video.id}/${slug}`);
    
  };
  return (
    <div className="relative flex min-h-screen w-full flex-col justify-center px-4 pt-2 pb-8">

      <div className="mx-auto grid w-full max-w-12xl 
        grid-cols-1 
        sm:grid-cols-2 
        md:grid-cols-3  
        gap-6">
        {videos.map((video, index) => (
          <VideoCard
            key={video.id}
            {...video}
            hoverColorIndex={index}
            onClick={() => handleVideoClick(video)}
          />
        ))}

      </div>
    </div>
  );
}