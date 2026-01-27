import ChatBox from "@/components/ui/lobby-ui/chatbox";
function Lobby() {
  return (
    <div className="flex h-screen w-full overflow-x-hidden">
      <div className="w-[15%] p-2"> Player list</div>

      <div className="w-[55%] p-2 bg-gray-700">Game Settings</div>

      <div className="w-[30%] p-2 flex flex-col">
        <ChatBox />
      </div>
    </div>
  );
}

export default Lobby;
