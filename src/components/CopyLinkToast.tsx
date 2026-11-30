"use client";

import { useEffect, useState } from "react";
import { MaterialIcon } from "./Icons";
import { useTheme } from "@/theme/ThemeProvider";

interface CopyLinkToastProps {
  visible: boolean;
  trigger?: number;
  message?: string;
  duration?: number;
  onDismiss: () => void;
}

export default function CopyLinkToast({
  visible,
  trigger = 0,
  message = "Link copied!",
  duration = 2200,
  onDismiss,
}: CopyLinkToastProps) {
  const { colors, typography } = useTheme();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!visible) {
      setShow(false);
      return;
    }

    setShow(true);
    const timer = setTimeout(onDismiss, duration);
    return () => clearTimeout(timer);
  }, [visible, trigger, duration, onDismiss]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none">
      <div
        className="absolute left-1/2 -translate-x-1/2 modal-card pointer-events-auto"
        style={{ top: 76 }}
      >
        <button
          onClick={onDismiss}
          className="flex items-center gap-2.5 px-3.5 py-3 rounded-[14px] border min-w-[248px] max-w-[320px] transition-opacity hover:opacity-80"
          style={{
            backgroundColor: colors.surfaceContainerHigh,
            borderColor: colors.surfaceContainerHighest,
            boxShadow: "0 8px 16px rgba(0,0,0,0.4)",
          }}
        >
          <div
            className="w-[30px] h-[30px] rounded-full flex items-center justify-center shrink-0"
            style={{ backgroundColor: colors.primaryContainer + "33" }}
          >
            <MaterialIcon name="check" size={16} color={colors.primaryContainer} />
          </div>
          <div className="flex-1 text-left">
            <p
              className="text-[13px] font-semibold text-white"
              style={{ fontFamily: typography.bodyMd.fontFamily }}
            >
              {message}
            </p>
            <p
              className="text-[11px]"
              style={{
                color: "rgba(255, 255, 255, 0.6)",
                fontFamily: typography.bodySm.fontFamily,
              }}
            >
              Share the code with your friends
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}
