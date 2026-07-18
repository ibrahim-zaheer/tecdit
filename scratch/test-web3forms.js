const key = "f10eda29-b2b7-47c4-ba22-41daae96716a";

async function testSubmit() {
  try {
    console.log("Submitting test lead with key:", key);
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: key,
        name: "Test User",
        email: "test@example.com",
        phone: "123-456-7890",
        message: "Hello from diagnostic test script."
      }),
    });

    console.log("Response status:", response.status);
    console.log("Response headers:", [...response.headers.entries()]);
    
    const text = await response.text();
    console.log("Response body text:", text.slice(0, 1000));
    
    try {
      const json = JSON.parse(text);
      console.log("Parsed JSON:", json);
    } catch (e) {
      console.log("Failed to parse response as JSON. Error:", e.message);
    }
  } catch (error) {
    console.error("Fetch failed:", error);
  }
}

testSubmit();
