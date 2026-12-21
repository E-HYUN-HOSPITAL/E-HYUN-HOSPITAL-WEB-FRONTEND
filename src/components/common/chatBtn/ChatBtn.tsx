import { MessageCircle } from "lucide-react";
import styles from "./chatBtn.module.scss";

/** 채널톡 상담 버튼 — index.html 의 ChannelIO 가 .ch-launcher 클릭 시 상담창을 연다 */
export const ChatBtn = () => {
  return (
    <button
      type="button"
      className={`ch-launcher ${styles.container}`}
      title="채팅 상담"
      aria-label="채팅 상담"
      onClick={() =>
        (window as unknown as { ChannelIO?: (cmd: string) => void }).ChannelIO?.(
          "showMessenger",
        )
      }
    >
      <MessageCircle size={26} strokeWidth={2} />
    </button>
  );
};
