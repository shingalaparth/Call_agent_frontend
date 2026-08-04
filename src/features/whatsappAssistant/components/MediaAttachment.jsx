const MediaAttachment = ({ url, idx }) => {
  const filename = decodeURIComponent(
    url.split("/").pop()?.split("?")[0] || `File ${idx + 1}`,
  );
  const ext = filename.split(".").pop()?.toLowerCase() || "";
  const isImg = ["png", "jpg", "jpeg", "gif", "webp"].includes(ext);
  const isVid = ["mp4", "webm", "mov"].includes(ext);

  if (isImg)
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="col-span-full rounded-xl overflow-hidden border border-border block"
      >
        <img
          src={url}
          alt={filename}
          className="w-full object-cover rounded-xl"
          loading="lazy"
          style={{ maxHeight: 220 }}
        />
      </a>
    );

  if (isVid)
    return (
      <div className="col-span-full rounded-xl overflow-hidden border border-border">
        <video
          src={url}
          controls
          className="w-full rounded-xl block"
          style={{ maxHeight: 220 }}
        />
      </div>
    );

  return (
    <button
      type="button"
      onClick={() => window.open(url, "_blank", "noopener,noreferrer")}
      className="flex items-center gap-2.5 p-3 rounded-xl border border-border bg-muted transition-colors col-span-full w-full text-left hover:opacity-80"
    >
      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
        <span className="text-xs font-bold uppercase text-primary">
          {ext || "?"}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium truncate text-foreground">
          {filename}
        </p>
        <p className="text-[10px] mt-0.5 text-muted-foreground">Tap to open</p>
      </div>
    </button>
  );
};

export default MediaAttachment;
