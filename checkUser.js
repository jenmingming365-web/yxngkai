export async function handler(event) {
    const { user_id, zone_id } = event.queryStringParameters || {};
  
    if (!user_id || !zone_id) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          status: false,
          message: "Missing user_id or zone_id"
        })
      };
    }
  
    try {
      const apiUrl = `https://www.zttopup.com/api/check-user?user_id=${encodeURIComponent(
        user_id
      )}&zone_id=${encodeURIComponent(zone_id)}`;
  
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
  
      const data = await response.json();
  
      return {
        statusCode: 200,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      };
    } catch (error) {
      return {
        statusCode: 500,
        body: JSON.stringify({
          status: false,
          message: "Server error"
        })
      };
    }
  }
  