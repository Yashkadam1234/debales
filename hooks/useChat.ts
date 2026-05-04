export function useChat(slug: string, conversationId: string | null) {
  const sendMessage = async (text: string) => {
    return fetch(`/api/${slug}/chat`, {
      method: "POST",
      body: JSON.stringify({
        message: text,
        conversationId,
      }),
    }).then((r) => r.json());
  };

  return { sendMessage };
}