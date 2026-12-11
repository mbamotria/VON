"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";

export function ThemeToggle(){
  const dark=useSyncExternalStore(subscribeTheme,getTheme,()=>false);
  useEffect(()=>{document.documentElement.dataset.theme=dark?"dark":"light";},[dark]);
  function toggle(){const next=!dark;localStorage.setItem("von-theme",next?"dark":"light");window.dispatchEvent(new Event("von-theme-change"));}
  return <button type="button" className="theme-toggle" onClick={toggle} aria-label={`Switch to ${dark?"light":"dark"} mode`} title={`Switch to ${dark?"light":"dark"} mode`}>{dark?<Sun size={17}/>:<Moon size={17}/>}</button>;
}

function getTheme(){const saved=localStorage.getItem("von-theme");return saved?saved==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;}
function subscribeTheme(callback:()=>void){window.addEventListener("storage",callback);window.addEventListener("von-theme-change",callback);return()=>{window.removeEventListener("storage",callback);window.removeEventListener("von-theme-change",callback)}}
