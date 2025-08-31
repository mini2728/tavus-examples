import { AnimatedWrapper } from "@/components/DialogWrapper";
import React, { useEffect, useRef } from "react";
import { useAtom } from "jotai";
import { screenAtom } from "@/store/screens";
import { Video } from "lucide-react";
import AudioButton from "@/components/AudioButton";
import santaVideo from "@/assets/video/introBGVideo.mp4";
import { musicVolumeAtom } from "@/store/musicVolume";
import { apiTokenAtom } from "@/store/tokens";

export const Intro: React.FC = () => {
  const [, setScreenState] = useAtom(screenAtom);
  const [musicVolume, setMusicVolume] = useAtom(musicVolumeAtom);
  const [token, setToken] = useAtom(apiTokenAtom);
  const buttonRef = useRef<HTMLButtonElement>(null); // 取得 AudioButton 參考

  // 預設 token 設定
  useEffect(() => {
    if (!token) {
      // setToken("87294885e662454a932dafa71ea96203");
      setToken("33bbffa8ba2243648433863a95e721ed");
      
    }
  }, [token, setToken]);

  // 進入畫面後自動觸發 "Talk to Santa"
  useEffect(() => {
    if (buttonRef.current) {
      buttonRef.current.click(); // 模擬按鈕點擊
    }
  }, []);

  const handleClick = () => {
    if (musicVolume === 0) {
      setMusicVolume(0.3);
    }
    setScreenState({ currentScreen: "instructions" });
  };

  return (
    <AnimatedWrapper>
      <div className="flex size-full flex-col items-center justify-center">
        <video
          src={santaVideo}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-primary-overlay" />
        <div className="relative z-10 flex flex-col items-center gap-4">
          <AudioButton
            ref={buttonRef} // 讓 useRef 取得按鈕元素
            onClick={handleClick}
            className="relative z-10"
          >
            <Video className="size-5" />
            與聖誕老人對話
          </AudioButton>
        </div>
      </div>
    </AnimatedWrapper>
  );
};
