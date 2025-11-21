"use client"
import { useState, useRef } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { StaticImageData } from "next/image";

interface VideoCardProps {
  thumbnail: string | StaticImageData;
  title: string;
  channelName: string;
  views: string;
  uploadedAt: string;
  duration: string;
  videoUrl?: string;
  hoverColorIndex: number;
  onClick?: () => void;
}

export const VideoCard = ({
  thumbnail,
  title,
  channelName,
  views,
  uploadedAt,
  duration,
  videoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  hoverColorIndex,
  onClick,
}: VideoCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current && !isMenuOpen) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {
      });
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const handleCardClick = (e: React.MouseEvent) => {
    // Prevent click when interacting with menu
    if ((e.target as HTMLElement).closest("[data-menu]")) {
      return;
    }
    onClick?.();
  };

  const handleMenuClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };
  const thumbnailSrc =
    typeof thumbnail === "string"
      ? thumbnail
      : (thumbnail as StaticImageData).src;
  return (
    <div
      className={cn(
        "group cursor-pointer rounded-xl overflow-hidden border border-border bg-card transition-all duration-300",
        "hover:bg-primary/10",
        "hover:shadow-video-card-hover"
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
    >
      <div className="relative aspect-video bg-secondary overflow-hidden border-b border-border">
        <img
          src={thumbnailSrc}
          alt={title}
          className={cn(
            "w-full h-full object-cover transition-opacity duration-300",
            isHovered ? "opacity-0" : "opacity-100"
          )}
        />
        <video
          ref={videoRef}
          src={videoUrl}
          muted
          loop
          playsInline
          className={cn(
            "absolute inset-0 w-full h-full object-cover transition-opacity duration-300",
            isHovered ? "opacity-100" : "opacity-0"
          )}
        />
        <div className="absolute bottom-2 right-2 bg-black/90 text-white text-xs font-semibold px-2 py-1 rounded">
          {duration}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-3 relative">
        <div className="flex gap-3">
          <Avatar className="h-9 w-9 flex-shrink-0 mt-1">
            <AvatarFallback className="bg-primary text-primary-foreground text-sm font-semibold">
              {channelName.charAt(0)}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0 pr-8">
            <h3 className="font-semibold text-sm leading-tight line-clamp-2 mb-1 group-hover:text-primary transition-colors hover:text-teal-300">
              {title}
            </h3>
            <div className="space-y-0.5">
              <p className="text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                {channelName}
              </p>
              <p className="text-xs text-muted-foreground">
                {views} • {uploadedAt}
              </p>
            </div>
          </div>

          {/* 3-Dot Menu */}
          <div
            className="absolute top-2 right-2"
            data-menu
            onClick={handleMenuClick}
          >
            <DropdownMenu onOpenChange={setIsMenuOpen}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-secondary"
                >
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem>Add to Watch Later</DropdownMenuItem>
                <DropdownMenuItem>Add to Playlist</DropdownMenuItem>
                <DropdownMenuItem>Share</DropdownMenuItem>
                <DropdownMenuItem>Not interested</DropdownMenuItem>
                <DropdownMenuItem>Report</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </div>
  );
};
