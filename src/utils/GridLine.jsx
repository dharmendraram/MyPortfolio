import React, { Fragment } from "react";
import { useTheme } from "../context/ThemeContext";

const GridLine = () => {
  const { isDark } = useTheme();
  const gridColor = isDark ? 'border-white/10' : 'border-slate-300/70';
  
  return (
    <Fragment>
      <div className="relative w-full h-full">
        <div className={`absolute inset-x-0 top-1/3 border-t ${gridColor}`} />
        <div className={`absolute inset-x-0 top-2/3 border-t ${gridColor}`} />
      </div>
    </Fragment>
  );
};

export default GridLine;
