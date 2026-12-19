export default {
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405 });
    }

    const response = await fetch(
      "https://raw.githubusercontent.com/AhmedElzoghby224/Smart-store/main/index.html"
    );

    if (!response.ok) {
      return new Response("Store file not found", { status: 502 });
    }

    return new Response(
      request.method === "HEAD" ? null : await response.text(),
      {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=UTF-8",
          "Cache-Control": "no-store"
        }
      }
    );
  }
};
