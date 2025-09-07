// api/oauth-callback.js
import axios from "axios";

export default async function handler(req, res) {
  const code = req.query.code;

  if (!code) {
    return res.status(400).send("No se recibió ningún code de Google");
  }

  try {
    // Intercambiar el code por access_token y refresh_token
    const response = await axios.post("https://oauth2.googleapis.com/token", null, {
      params: {
        code,
        client_id: process.env.CLIENT_ID,
        client_secret: process.env.CLIENT_SECRET,
        redirect_uri: process.env.REDIRECT_URI,
        grant_type: "authorization_code",
      },
    });

    const { access_token, refresh_token, expires_in } = response.data;

    console.log("✅ Access token:", access_token);
    console.log("✅ Refresh token:", refresh_token);

    // ⚠️ En un proyecto real, aquí deberías guardar refresh_token en tu DB
    // por ahora solo lo devolvemos para pruebas

    // Responder al frontend (React)
    res.json({
      success: true,
      access_token,
      refresh_token,
      expires_in,
    });

  } catch (error) {
    console.error("❌ Error en OAuth:", error.response?.data || error.message);
    res.status(500).send("Error intercambiando el code por tokens");
  }
}
