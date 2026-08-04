// src/shared/livekit/livekitClient.js

import { Room, RoomEvent, Track, createLocalAudioTrack } from "livekit-client";

const LIVEKIT_URL = import.meta.env.VITE_LIVEKIT_URL;

/**
 * Create & connect a LiveKit room
 */
export const connectLiveKit = async ({
  token,
  roomRef,
  micTrackRef,
  audioElsRef,
  onParticipantDisconnected,
}) => {
  if (!token) throw new Error("LiveKit token missing");
  if (roomRef.current) return roomRef.current;

  const room = new Room({
    adaptiveStream: true,
    dynacast: true,
  });

  roomRef.current = room;

  const attachAudioTrack = (track) => {
    const audioEl = track.attach();
    audioEl.autoplay = true;
    audioEl.style.display = "none";
    document.body.appendChild(audioEl);
    audioElsRef.current.push(audioEl);
  };

  // ✅ Register listener BEFORE connecting so no events are missed
  room.on(RoomEvent.TrackSubscribed, (track) => {
    if (track.kind === Track.Kind.Audio) {
      attachAudioTrack(track);
    }
  });

  await room.connect(LIVEKIT_URL, token, { autoSubscribe: true });
  await room.startAudio();

  room.on(RoomEvent.Disconnected, () => {
    onParticipantDisconnected?.();
  });

  // ✅ Use audioTrackPublications instead of audioTracks
  room.remoteParticipants.forEach((p) => {
    p?.audioTrackPublications?.forEach((pub) => {
      if (pub.isSubscribed && pub.track) {
        attachAudioTrack(pub.track);
      }
    });
  });

  // Mic
  const micTrack = await createLocalAudioTrack();
  micTrackRef.current = micTrack;
  await room.localParticipant.publishTrack(micTrack);

  return room;
};

/**
 * Disconnect & cleanup LiveKit
 */
export const disconnectLiveKit = async ({
  roomRef,
  micTrackRef,
  audioElsRef,
}) => {
  try {
    micTrackRef.current?.stop();
    micTrackRef.current = null;

    audioElsRef?.current?.forEach((el) => el.remove());
    audioElsRef.current = [];

    await roomRef.current?.disconnect();
    roomRef.current = null;
  } catch {
    // ignore cleanup errors
  }
};
