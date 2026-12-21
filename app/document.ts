import { Be_Vietnam_Pro } from "next/font/google";

export const font = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
});

// Applies the saved theme before first paint. Documents that replace the
// root layout (global-not-found) need it too.
export const themeScript = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;
