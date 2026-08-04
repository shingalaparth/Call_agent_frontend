const WatermarkLogo = () => {
  return (
    <div className="-z-10 fixed -top-70 -right-70 pointer-events-none">
      <img
        src="/mm_logo.webp"
        alt="Background Logo"
        aria-hidden="true"
        className="w-[1000px] dark:opacity-5 opacity-10 transform rotate-[40deg]"
      />
    </div>
  );
};

export default WatermarkLogo;
