// lib/federation-react.ts
import * as React from "react";

export const ActiveReact: typeof React =
  (typeof window !== "undefined" &&
    (window as Window & { __HOST_REACT__?: typeof React }).__HOST_REACT__) ||
  React;

export const {
  use,
  useState,
  useEffect,
  useContext,
  useTransition,
  useMemo,
  useCallback,
  useRef,
} = ActiveReact;