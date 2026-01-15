import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

type FeedPostProps = {
  name: string;
  role: string;
  time: string;
  content: string;
};

export default function FeedPost({ name, role, time, content }: FeedPostProps) {
  return (
    <Paper sx={{ p: 2 }}>
      <Stack spacing={2}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar>{name[0]}</Avatar>
          <Box>
            <Typography variant="subtitle2">{name}</Typography>
            <Typography variant="body2" color="text.secondary">
              {role} • {time}
            </Typography>
          </Box>
        </Stack>

        <Typography variant="body1">{content}</Typography>

        <Divider />

        <Stack direction="row" spacing={1}>
          <Button size="small">Like</Button>
          <Button size="small">Comment</Button>
          <Button size="small">Share</Button>
        </Stack>
      </Stack>
    </Paper>
  );
}
