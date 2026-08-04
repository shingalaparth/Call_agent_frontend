import { acceptCallApi } from "@/shared/store/commonSlice";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { formatRoomNumber } from "@/shared/utils/common";
import { formatDuration } from "@/shared/utils/date";
import { database } from "@/shared/utils/firebase";
import {
  connectLiveKit,
  disconnectLiveKit,
} from "@/shared/utils/livekitClient";
import { onValue, ref } from "firebase/database";
import {
  BellOff,
  PhoneCall,
  PhoneIncoming,
  PhoneOff,
  User,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";

const CallManager = () => {
  const dispatch = useDispatch();
  const ringtoneRef = useRef(null);
  const roomRef = useRef(null);
  const micTrackRef = useRef(null);
  const audioElsRef = useRef([]);

  const [calls, setCalls] = useState({});
  const [activeCallId, setActiveCallId] = useState(null);
  const [callStartTime, setCallStartTime] = useState(null);
  const [callDuration, setCallDuration] = useState(0);
  const [isAccepting, setIsAccepting] = useState(false);
  const [activeRoomName, setActiveRoomName] = useState(null);
  const [audioUnlocked, setAudioUnlocked] = useState(() => {
    return sessionStorage.getItem("audioUnlocked") === "true";
  });

  const workspaceId = localStorage.getItem("workspace");

  // helper functions
  const getIgnoredIds = () => {
    try {
      return JSON.parse(sessionStorage.getItem("ignoredCallIds") || "[]");
    } catch {
      return [];
    }
  };

  const addIgnoredId = (id) => {
    const current = getIgnoredIds();
    sessionStorage.setItem("ignoredCallIds", JSON.stringify([...current, id]));
  };

  useEffect(() => {
    if (!callStartTime) return;
    const interval = setInterval(() => {
      setCallDuration(Math.floor((Date.now() - callStartTime) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [callStartTime]);

  // Init ringtone
  useEffect(() => {
    ringtoneRef.current = new Audio("/ringingphone.mp3");
    ringtoneRef.current.loop = true;
    return () => {
      ringtoneRef.current?.pause();
      ringtoneRef.current = null;
    };
  }, []);

  const tryUnlockAudio = async () => {
    try {
      // Use a silent buffer to unlock audio context — never touches the ringtone,
      // so Chrome has nothing to show in the media notification.
      const ctx = new AudioContext();
      await ctx.resume();
      const buf = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      src.start(0);
      await ctx.close();
      sessionStorage.setItem("audioUnlocked", "true");
      setAudioUnlocked(true);
      return true;
    } catch {
      return false;
    }
  };

  // Firebase listener
  useEffect(() => {
    if (!workspaceId) return;
    const callsRef = ref(database, `handoffs/${workspaceId}`);
    const unsubscribe = onValue(callsRef, (snapshot) => {
      setCalls(snapshot.val() || {});
    });
    return () => unsubscribe();
  }, [workspaceId]);

  const ignoredIds = getIgnoredIds();
  const visibleCalls = Object.fromEntries(
    Object.entries(calls).filter(([id]) => !ignoredIds.includes(id)),
  );
  const hasIncomingCall = Object.keys(visibleCalls).length > 0;

  useEffect(() => {
    const handleFirstInteraction = async () => {
      if (audioUnlocked) return;

      const unlocked = await tryUnlockAudio();
      if (unlocked) {
        document.removeEventListener("pointerdown", handleFirstInteraction);
      }
    };

    document.addEventListener("pointerdown", handleFirstInteraction);

    return () => {
      document.removeEventListener("pointerdown", handleFirstInteraction);
    };
  }, [audioUnlocked]);

  useEffect(() => {
    if (!audioUnlocked) return;
    if (hasIncomingCall && !activeCallId) {
      ringtoneRef.current?.play().catch(() => {
        sessionStorage.removeItem("audioUnlocked");
        setAudioUnlocked(false);
      });
    } else {
      stopRingtone();
    }
  }, [hasIncomingCall, audioUnlocked, activeCallId]);

  const stopRingtone = () => {
    if (!ringtoneRef.current) return;
    ringtoneRef.current.pause();
    ringtoneRef.current.currentTime = 0;
  };

  const handleAccept = async (id, value) => {
    if (!workspaceId || activeCallId || isAccepting) return;

    stopRingtone();
    setIsAccepting(true);
    setActiveRoomName(value?.roomName);

    try {
      const response = await dispatch(
        acceptCallApi({ handoffId: id, identity: "humanAgent" }),
      );

      if (response?.status_code === 200) {
        await connectLiveKit({
          token: response.data.token,
          roomRef,
          micTrackRef,
          audioElsRef,
          onParticipantDisconnected: handleEndCall,
        });

        setActiveCallId(id);
        setCallStartTime(Date.now());
      } else {
        addIgnoredId(id);
      }
    } catch {
      addIgnoredId(id);
    } finally {
      setIsAccepting(false);
    }
  };

  const handleEndCall = async () => {
    await disconnectLiveKit({ roomRef, micTrackRef, audioElsRef });
    setActiveRoomName(null);
    setActiveCallId(null);
    setCallStartTime(null);
    setCallDuration(0);
  };

  const handleReject = (id) => {
    addIgnoredId(id);
    setCalls((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      disconnectLiveKit({ roomRef, micTrackRef, audioElsRef });
    };
  }, []);

  const isOpen = hasIncomingCall || !!activeCallId || isAccepting;

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent
        className="sm:max-w-md"
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        {/* Audio not yet unlocked  */}
        {!audioUnlocked && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <BellOff className="w-5 h-5 text-muted-foreground" />
                Enable Incoming Calls
              </DialogTitle>
            </DialogHeader>
            <p className="text-sm text-muted-foreground mt-1">
              Click the button below once to allow call notifications in this
              session.
            </p>
            <Button onClick={tryUnlockAudio} className="w-full mt-4">
              Enable Notifications
            </Button>
          </>
        )}

        {/* Audio unlocked, no active call → show incoming list */}
        {audioUnlocked && !activeCallId && !isAccepting && hasIncomingCall && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <PhoneIncoming className="w-5 h-5 text-green-500" />
                Incoming Calls
              </DialogTitle>
            </DialogHeader>
            <div className="flex flex-col gap-3 mt-3">
              {Object.entries(visibleCalls).map(([id, value]) => (
                <div
                  key={id}
                  className="flex items-center justify-between gap-3 rounded-lg border p-3"
                >
                  {/* Caller info */}
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted">
                      <User className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <span className="font-medium text-sm">
                      {formatRoomNumber(value.roomName)}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleAccept(id, value)}
                      size="sm"
                      className="bg-green-600 hover:bg-green-700 gap-1"
                    >
                      <PhoneCall className="h-4 w-4" />
                      Accept
                    </Button>
                    <Button
                      onClick={() => handleReject(id)}
                      size="sm"
                      className="bg-red-600 hover:bg-red-700 gap-1"
                    >
                      <PhoneOff className="h-4 w-4" />
                      Reject
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Accepting in progress (bridge state) */}
        {audioUnlocked && isAccepting && !activeCallId && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <PhoneCall className="w-5 h-5 text-green-500 animate-pulse" />
                Connecting...
              </DialogTitle>
            </DialogHeader>
            <p className="text-sm text-muted-foreground mt-1">
              <p className="text-sm text-muted-foreground mt-1">
                Connecting to {formatRoomNumber(activeRoomName)}...
              </p>
            </p>
          </>
        )}

        {/*  Active call — hide all other calls */}
        {activeCallId && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <PhoneCall className="w-5 h-5 text-green-500" />
                Call in Progress
              </DialogTitle>
            </DialogHeader>

            <div className="mt-4 flex flex-col items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <User className="h-9 w-9 text-muted-foreground" />
              </div>

              <p className="text-base font-semibold">
                {formatRoomNumber(activeRoomName)}
              </p>

              <div className="text-center">
                <p className="text-2xl font-semibold tabular-nums">
                  {formatDuration(callDuration)}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Call duration
                </p>
              </div>

              <Button
                onClick={handleEndCall}
                className="w-full bg-red-600 hover:bg-red-700 gap-2"
              >
                <PhoneOff className="h-4 w-4" />
                End Call
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CallManager;
