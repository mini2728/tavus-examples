import {
  AnimatedTextBlockWrapper,
  DialogWrapper,
  StaticTextBlockWrapper,
} from "@/components/DialogWrapper";
import React from "react";

export const NiceForm: React.FC = () => {
  return (
    <DialogWrapper>
      <AnimatedTextBlockWrapper>
        <StaticTextBlockWrapper
          imgSrc="/images/nice.png"
          title="Great job"
          titleClassName="sm:max-w-full bg-[linear-gradient(91deg,_#43BF8F_16.63%,_#FFF_86.96%)]"
          description="聖誕老人檢查了兩次好人名單，確定你已經上榜啦！保持這份善良，我們下次見!"
        />
      </AnimatedTextBlockWrapper>
    </DialogWrapper>
  );
};
