import { Card, CardContent, Typography, Chip, Box } from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import EventIcon from "@mui/icons-material/Event";
import SchoolIcon from "@mui/icons-material/School";

const typeConfig = {
  Placement: { color: "success", icon: <WorkIcon fontSize="small" /> },
  Event:     { color: "primary", icon: <EventIcon fontSize="small" /> },
  Result:    { color: "warning", icon: <SchoolIcon fontSize="small" /> },
};

export function NotificationCard({ notification }) {
  const type = notification?.type || notification?.Type || "Event";
  const config = typeConfig[type] || { color: "default" };

  return (
    <Card sx={{
      borderRadius: 2,
      boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
      "&:hover": { boxShadow: "0 4px 12px rgba(0,0,0,0.15)", transform: "translateY(-1px)" },
      transition: "all 0.2s ease",
      cursor: "pointer"
    }}>
      <CardContent sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="body1" fontWeight={500}>
          {notification?.Message || notification?.message || "Notification"}
        </Typography>
        <Chip
          label={type}
          color={config.color}
          size="small"
          icon={config.icon}
        />
      </CardContent>
    </Card>
  );
}