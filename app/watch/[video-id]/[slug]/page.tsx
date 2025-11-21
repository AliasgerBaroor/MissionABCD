import ClientVideoPlayer from "@/components/molecules/VideoPlayer/ClientPlayer";
import dynamic from "next/dynamic";
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const VideoDetail: React.FC = () => {

  return (
    <div className="flex flex-col gap-8 px-8">
      <div className="flex gap-8">
      <div className="flex-[0.7]">
        <ClientVideoPlayer
        mediaProps={{
          src: "https://stream.mux.com/DS00Spx1CV902MCtPj5WknGlR102V5HFkDe/high.mp4",
          muted: true,
          preload: "auto"
        }}
      />
      </div>
      <Tabs defaultValue="path" className="flex-[0.3]">
  <TabsList>
    <TabsTrigger value="path">Path</TabsTrigger>
    <TabsTrigger value="tasks">Tasks</TabsTrigger>
    <TabsTrigger value="about">About</TabsTrigger>
  </TabsList>
  <TabsContent value="path">Make changes to your path here.</TabsContent>
  <TabsContent value="tasks">Change your password here.</TabsContent>
  <TabsContent value="about">Change your about here.</TabsContent>
</Tabs>
      </div>
     {/* editor */}
    </div>
  );
};

export default VideoDetail;
