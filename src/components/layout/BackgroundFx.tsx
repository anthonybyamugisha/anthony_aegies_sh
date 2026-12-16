const BackgroundFx = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-base-900" />

      <div className="absolute inset-0 tech-grid opacity-70 sm:animate-grid-drift" />
      <div className="absolute inset-0 tech-grid-fine opacity-40" />

      <div className="absolute left-1/2 top-[26%] w-[26rem] h-[26rem] sm:w-[68rem] sm:h-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl sm:blur-3xl glow-a" />
      <div className="absolute right-[-8rem] bottom-[8%] w-[18rem] h-[18rem] sm:right-[-10rem] sm:w-[34rem] sm:h-[34rem] rounded-full blur-2xl sm:blur-3xl glow-b" />

      <div className="absolute inset-0 vignette" />
      <div className="absolute inset-0 crt-scanlines opacity-50" />
    </div>
  );
};

export default BackgroundFx;
