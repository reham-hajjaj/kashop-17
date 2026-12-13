import {
  Box,
  Typography,
  LinearProgress,
} from "@mui/material";

import { useTranslation } from "react-i18next";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

function ProfileTierProgress() {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "274.33px",
        height: "126px",
        p: 2,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "flex-start",
        gap: 1.5,
        backgroundColor: "#F7F7F8",
        borderRadius: "8px",
      }}
    >
      {/* Icon */}
      <Box
        sx={{
          width: "34.76px",
          height: "34.76px",
          minWidth: "34.76px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FCE7F3",
          borderRadius: "6px",
        }}
      >
        <EmojiEventsIcon
          sx={{
            fontSize: "24.33px",
            color: "#C13C98",
          }}
        />
      </Box>

      {/* Content */}
      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          gap: 0.5,
        }}
      >
        {/* Title */}
        <Typography
          sx={{
            fontFamily: "Roboto, Arial, sans-serif",
            fontSize: "18px",
            fontWeight: 600,
            lineHeight: 1.3,
            color: "#263957",
          }}
        >
          {t("profile.tierProgress")}
        </Typography>

        {/* Description */}
        <Typography
          sx={{
            fontFamily: "Roboto, Arial, sans-serif",
            fontSize: "12px",
            lineHeight: 1.5,
            color: "#9299A5",
          }}
        >
          {t("profile.tierProgressDescription")}
        </Typography>

        {/* Progress Bar */}
        <LinearProgress
          variant="determinate"
          value={90}
          sx={{
            mt: 1,
            height: "6px",
            borderRadius: "4px",
            backgroundColor: "#F1EAF0",

            "& .MuiLinearProgress-bar": {
              backgroundColor: "#C13C98",
              borderRadius: "4px",
            },
          }}
        />
      </Box>
    </Box>
  );
}

export default ProfileTierProgress;