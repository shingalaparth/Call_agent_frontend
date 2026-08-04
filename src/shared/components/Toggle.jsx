import { motion } from "framer-motion";

const Toggle = ({ onToggle, selected, options = [] }) => {
  return (
    <div className="relative bg-card backdrop-blur-sm rounded-lg p-1 flex w-full border border-border">
      <motion.div
        className="absolute top-1 bottom-1 bg-accent rounded-md"
        layout
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        style={{
          width: "50%",
          left: selected === options?.[0]?.id ? "4px" : "",
          right: selected === options?.[1]?.id ? "4px" : "",
        }}
      />

      {options.map((option) => (
        <motion.button
          key={option.id}
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          onClick={() => onToggle(option.id)}
          className="relative z-10 flex items-center justify-center py-2 sm:py-3 w-full gap-1 sm:gap-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-200 text-foreground cursor-pointer"
        >
          <span className="flex-shrink-0 text-sm sm:text-base">
            {option.icon}
          </span>
          <span className="text-xs sm:text-sm">{option.label}</span>
        </motion.button>
      ))}
    </div>
  );
};

export default Toggle;
