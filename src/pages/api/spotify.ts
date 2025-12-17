export const prerender = false
import type { APIRoute } from 'astro'
import { getSecret } from 'astro:env/server'

const TOKEN_ENDPOINT = 'https://accounts.spotify.com/api/token'
const NOW_PLAYING_ENDPOINT = 'https://api.spotify.com/v1/me/player/currently-playing'

async function getAccessToken() {
  const refreshToken = getSecret('SPOTIFY_REFRESH_TOKEN')
  if (!refreshToken) {
    throw new Error('No refresh token set')
  }
  const res = await fetch(TOKEN_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization:
        'Basic ' +
        Buffer.from(
          `${getSecret('SPOTIFY_CLIENT_ID')}:${getSecret('SPOTIFY_CLIENT_SECRET')}`,
        ).toString('base64'),
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
    }),
  })

  return res.json()
}

export const GET: APIRoute = async () => {
  const { access_token } = await getAccessToken()

  const res = await fetch(NOW_PLAYING_ENDPOINT, {
    headers: {
      Authorization: `Bearer ${access_token}`,
    },
  })

  // Nothing currently playing
  if (res.status === 204 || res.status > 400) {
    return new Response(JSON.stringify({ isPlaying: false }), {
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const data = await res.json()

  return new Response(
    JSON.stringify({
      isPlaying: data.is_playing,
      title: data.item?.name ?? null,
      artist: data.item?.artists?.map((a: { name: string }) => a.name).join(', ') ?? null,
      albumArt: data.item?.album?.images?.[0]?.url ?? null,
      songUrl: data.item?.external_urls?.spotify ?? null,
    }),
    { headers: { 'Content-Type': 'application/json' } },
  )
}
