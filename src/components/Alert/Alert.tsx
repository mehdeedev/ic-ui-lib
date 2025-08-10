import React from "react";

type AlertProps = {
  message: string;
  type?: "success" | "error" | "info";
};

export const Alert: React.FC<AlertProps> = ({ message, type = "info" }) => {
  const colors: Record<typeof type, string> = {
    success: "bg-green-200 text-green-800",
    error: "bg-red-200 text-red-800",
    info: "bg-blue-200 text-blue-800"
  };
  return <div className={`p-3 rounded ${colors[type]}`}>{message}</div>;
};
