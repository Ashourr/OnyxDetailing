"use client";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../store";
import { setTheme, type ThemeMode } from "./ThemeSlice";

const ThemeInitializer = (): null => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    const isValidTheme = (val: string | null): val is ThemeMode =>
      val === "dark" || val === "light";

    const defaultTheme: ThemeMode = isValidTheme(savedTheme)
      ? savedTheme
      : "dark";

    document.documentElement.setAttribute("data-theme", defaultTheme);
    dispatch(setTheme(defaultTheme));
  }, [dispatch]);

  return null;
};

export default ThemeInitializer;
