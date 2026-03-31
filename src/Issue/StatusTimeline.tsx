import React from "react";
import { Stack, Chip, Typography } from "@mui/material";

type StatusType = "Pending" | "In Progress" | "Resolved";

interface StatusTimelineProps {
  status: StatusType;
}

const StatusTimeline: React.FC<StatusTimelineProps> = ({ status }) => {
  const steps: StatusType[] = ["Pending", "In Progress", "Resolved"];

  const getChipColor = (step: StatusType) => {
    if (step === status) return "primary";
    if (steps.indexOf(step) < steps.indexOf(status)) return "success";
    return "default";
  };

  return (
    <>
      <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>
        Issue Status
      </Typography>

      <Stack direction="row" spacing={2}>
        {steps.map((step) => (
          <Chip
            key={step}
            label={step}
            color={getChipColor(step)}
            variant={step === status ? "filled" : "outlined"}
          />
        ))}
      </Stack>
    </>
  );
};

export default StatusTimeline;
