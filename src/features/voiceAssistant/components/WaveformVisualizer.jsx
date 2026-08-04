import { useAudioVisualization } from "@/features/voiceAssistant/hooks/useAudioVisualization";

const WaveformVisualizer = ({ isActive }) => {
  const { audioData } = useAudioVisualization({ isActive });
  return (
    <div className="flex items-center justify-center h-64 w-64 mx-auto mb-4">
      <div className="relative">
        <svg width="240" height="240" className="transform -rotate-90">
          {audioData.slice(0, 32).map((height, index) => {
            const angle = (index * 360) / 32;
            const normalizedHeight = isActive ? Math.max(height, 15) : 15;
            const barHeight = (normalizedHeight / 100) * 60;
            const x1 = 120 + Math.cos((angle * Math.PI) / 180) * 70;
            const y1 = 120 + Math.sin((angle * Math.PI) / 180) * 70;
            const x2 =
              120 + Math.cos((angle * Math.PI) / 180) * (70 + barHeight);
            const y2 =
              120 + Math.sin((angle * Math.PI) / 180) * (70 + barHeight);

            return (
              <line
                key={index}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={isActive ? `#ffff` : "#4B5563"}
                strokeWidth="3"
                strokeLinecap="round"
                className="transition-all duration-100"
                style={{
                  opacity: isActive ? 0.9 : 0.4,
                  filter: isActive
                    ? "drop-shadow(0 0 8px rgba(168, 85, 247, 0.4))"
                    : "none",
                }}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className={`w-16 h-16 rounded-full border-2 transition-all duration-300 ${
              isActive
                ? "bg-white/20 border-white animate-pulse"
                : " border-gray-600"
            }`}
          >
            <div className="w-full h-full flex items-center justify-center">
              <div
                className={`w-8 h-8 rounded-full transition-colors ${
                  isActive ? "bg-white" : "bg-gray-500"
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaveformVisualizer;
