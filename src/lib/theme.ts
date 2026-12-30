export const THEME_STORAGE_KEY = "theme";

export const themeInitScript = `(function(){try{document.documentElement.classList.add("js");var stored=localStorage.getItem("${THEME_STORAGE_KEY}");var dark=stored!=="light";document.documentElement.classList.toggle("dark",dark);}catch(e){document.documentElement.classList.add("js");}})();`;
