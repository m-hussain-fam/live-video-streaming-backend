import { AccessToken } from 'livekit-server-sdk'

export function createLiveKitToken({
  roomName,
  identity,
  role,
}) {
  const at = new AccessToken(
    process.env.LIVEKIT_API_KEY,
    process.env.LIVEKIT_API_SECRET,
    { identity }
  )

  // Role based permissions
  if (role === 'camera') {
    at.addGrant({
      roomJoin: true,
      room: roomName,
      canPublish: true,
      canSubscribe: false,
    })
  }

  if (role === 'admin') {
    at.addGrant({
      roomJoin: true,
      room: roomName,
      canPublish: false,
      canSubscribe: true,
    })
  }

  if (role === 'super-admin') {
    at.addGrant({
      roomJoin: true,
      room: roomName,
      canPublish: true,
      canSubscribe: true,
    })
  }

  return at.toJwt()
}
