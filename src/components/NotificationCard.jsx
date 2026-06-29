import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
} from "@mui/material";

export function NotificationCard({ notification }) {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography variant="h6">
            {notification?.Type}
          </Typography>

          <Chip
            label={notification?.Viewed ? "Viewed" : "New"}
            color={notification?.Viewed ? "default" : "primary"}
            size="small"
          />
        </Stack>

        <Typography sx={{ mt: 1 }}>
          {notification?.Message}
        </Typography>
      </CardContent>
    </Card>
  );
}