// Material Icons component using Google Material Symbols font via CDN
// This replaces @expo/vector-icons for the web

import React from "react";

interface IconProps {
  name: string;
  size?: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}

// Material Icons using the span + ligature approach (loaded via CDN link in layout)
export function MaterialIcon({ name, size = 24, color, className = "", style }: IconProps) {
  return (
    <span
      className={`material-symbols-outlined select-none ${className}`}
      style={{
        fontSize: size,
        color,
        lineHeight: 1,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24",
        ...style,
      }}
    >
      {name}
    </span>
  );
}

// Ionicons-equivalent using Material Symbols with specific name mappings
const ioniconsToMaterial: Record<string, string> = {
  "enter-outline": "login",
  "copy-outline": "content_copy",
  "log-out-outline": "logout",
  "chevron-forward": "chevron_right",
  "shield-checkmark-outline": "verified_user",
  "arrow-forward": "arrow_forward",
  "close": "close",
  "add": "add",
  "checkmark": "check",
  "paste": "content_paste",
};

export function IonIcon({ name, size = 24, color, className = "", style }: IconProps) {
  const materialName = ioniconsToMaterial[name] || name.replace(/-/g, "_");
  return (
    <MaterialIcon
      name={materialName}
      size={size}
      color={color}
      className={className}
      style={style}
    />
  );
}

// FontAwesome equivalent mappings
const faToMaterial: Record<string, string> = {
  "clock-rotate-left": "history",
  "plus": "add",
};

export function FAIcon({ name, size = 24, color, className = "", style }: IconProps) {
  const materialName = faToMaterial[name] || name.replace(/-/g, "_");
  return (
    <MaterialIcon
      name={materialName}
      size={size}
      color={color}
      className={className}
      style={style}
    />
  );
}

// Octicons equivalent  
const octiconsToMaterial: Record<string, string> = {
  "paste": "content_paste",
};

export function OcticonIcon({ name, size = 24, color, className = "", style }: IconProps) {
  const materialName = octiconsToMaterial[name] || name.replace(/-/g, "_");
  return (
    <MaterialIcon
      name={materialName}
      size={size}
      color={color}
      className={className}
      style={style}
    />
  );
}
