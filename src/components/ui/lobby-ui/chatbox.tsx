"use client";
import * as React from "react";
export default function ChatBox() {
  const [messages, setMessages] = React.useState<string[]>([]);
  const [input, setInput] = React.useState<string>("");
  const inputRef = React.useRef<HTMLInputElement>(null);
  const sendMessage = () => {
    if (input.trim() === "") return;
    setMessages([...messages, input]);
    setInput("");
    inputRef.current?.focus();
  };

  return (
    <div className="flex flex-col h-full p-2 border rounded bg-white text-black">
      <div className="flex-1 overflow-y-auto p-2 mb-2">
        {messages.map((msg, i) => (
          <div key={i} className="mb-1 bg-gray-300 p-2  w-full">
            {"Player " + [i] + ": " + msg}
          </div>
        ))}
      </div>

      <div className="flex gap-2 text-black">
        <input
          ref={inputRef}
          type="text"
          className="flex-1 border border-black rounded p-2"
          placeholder="Write your text here"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />

        <button
          className="ml-2 px-4 py-1 bg-blue-500 text-white rounded"
          onClick={sendMessage}
        >
          Send
        </button>
      </div>
    </div>
  );
}
