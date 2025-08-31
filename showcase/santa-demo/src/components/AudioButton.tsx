import React, { useCallback, useMemo } from "react";
import buttonBell from "@/assets/sounds/button_bell.mp3";
import { Button } from "@/components/ui/button";
import { ButtonProps } from "@/components/ui/button";

interface AudioButtonProps extends ButtonProps {
  children?: React.ReactNode;
}

const AudioButton = React.forwardRef<HTMLButtonElement, AudioButtonProps>(
  ({ onClick, children, ...props }, ref) => {
    const audio = useMemo(() => {
      const audioObj = new Audio(buttonBell);
      audioObj.volume = 0.7;
      return audioObj;
    }, []);

    const handleClick = useCallback(
      (event: React.MouseEvent<HTMLButtonElement>) => {
        audio.currentTime = 0;
        audio.play().catch((error) => {
          console.warn("Audio playback failed:", error);
        });

        onClick?.(event);
      },
      [audio, onClick],
    );

    return (
      <Button ref={ref} onClick={handleClick} {...props}>
        {children}
      </Button>
    );
  }
);

AudioButton.displayName = "AudioButton";

export default AudioButton;
