import React from "react";
import { Chip } from "@mui/material";

interface StatusChipProps {
  status: string;
}

const StatusChip: React.FC<StatusChipProps> = ({ status }) => {
  const getColor = () => {
    switch (status.toLowerCase()) {
      case "pending": return "error";
      case "in-progress": return "warning";
      case "resolved": return "success";
      default: return "default";
    }
  };

  return (
    <Chip 
      label={status.toUpperCase()} 
      color={getColor() as any} 
      size="small" 
      sx={{ fontWeight: "bold", borderRadius: "6px" }} 
    />
  );
};

export default StatusChip;