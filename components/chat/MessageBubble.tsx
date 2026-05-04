export default function MessageBubble({ message }: any) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`p-3 rounded max-w-xs ${
          isUser ? "bg-blue-500 text-white" : "bg-gray-200"
        }`}
      >
        <p>{message.content}</p>

        {message.steps?.length > 0 && (
          <div className="text-xs mt-2 text-gray-500">
            {message.steps.map((step: string, i: number) => (
              <div key={i}>• {step}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}