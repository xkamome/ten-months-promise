import React, { useEffect, useState } from "react";

interface Props {
  characterName: string;
  characterColor: string;
  text: string;
  onAdvance: () => void;
  isEnd: boolean;
}

const DialogueBox: React.FC<Props> = ({
  characterName,
  characterColor,
  text,
  onAdvance,
  isEnd,
}) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // 打字機效果
  useEffect(() => {
    setDisplayedText("");
    setIsTyping(true);
    let index = 0;
    const timer = setInterval(() => {
      index++;
      setDisplayedText(text.slice(0, index));
      if (index >= text.length) {
        clearInterval(timer);
        setIsTyping(false);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [text]);

  const handleClick = () => {
    if (isTyping) {
      // 點擊跳過打字
      setDisplayedText(text);
      setIsTyping(false);
    } else if (!isEnd) {
      onAdvance();
    }
  };

  return (
    <div className="dialogue-box" onClick={handleClick}>
      {/* 角色名 */}
      {characterName && (
        <div
          className="dialogue-character-name"
          style={{
            color: characterColor,
            textShadow: `0 0 10px ${characterColor}40`,
          }}
        >
          {characterName}
        </div>
      )}

      {/* 對話文字 */}
      <div className="dialogue-text">
        {displayedText}
        {isTyping && (
          <span style={{ opacity: 0.5, animation: "blink 0.5s infinite" }}>
            ▌
          </span>
        )}
      </div>

      {/* 提示 */}
      {!isTyping && (
        <div className="dialogue-hint">
          {isEnd ? "— END —" : "▼ 點擊繼續"}
        </div>
      )}
    </div>
  );
};

export default DialogueBox;
