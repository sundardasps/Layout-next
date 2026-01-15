import Stack from "@mui/material/Stack";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Chip from "@mui/material/Chip";

import FeedPost from "./FeedPost";
import { Card, CardContent } from "@mui/material";

export default function Feed() {
  return (
    <Stack spacing={2} sx={{ position: "sticky", }}>
      {/* Share box */}
      <Paper sx={{ p: 2 }}>
        <Stack spacing={2}>
          <Stack direction="row" spacing={2} alignItems="flex-start">
            <Avatar>S</Avatar>
            <TextField
              fullWidth
              placeholder="Share your thoughts..."
              size="small"
            />
          </Stack>

          <Divider />

          <Stack direction="row" spacing={1} justifyContent="space-between">
            <Button size="small">Photo</Button>
            <Button size="small">Video</Button>
            <Button size="small">File</Button>
            <Button variant="contained" size="small">
              Post
            </Button>
          </Stack>
        </Stack>
      </Paper>

      {/* Sort row */}
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="body2" color="text.secondary">
          Adverts may affect post order
        </Typography>
        <Chip label="Recent" size="small" />
      </Stack>

      <Card>
        <CardContent>
          <Typography variant="subtitle2">Suggested for you</Typography>
          <Typography variant="body2" color="text.secondary">
            Based on your profile and activity
          </Typography>
        </CardContent>
      </Card>

      {/* Feed posts */}
      <FeedPost
        name="Junior Digital Designer"
        role="153,390 followers"
        time="Sponsored"
        content="If you want to make a bold statement with your design work, look no further..."
      />

      <FeedPost
        name="Senior Backend Developers"
        role="Suggested"
        time="1d"
        content="We selected the best tech projects to find you the ideal job."
      />

      <FeedPost
        name="Senior Backend Developers"
        role="Suggested"
        time="1d"
        content="We selected the best tech projects to find you the ideal job."
      />


      <FeedPost
        name="Senior Backend Developers"
        role="Suggested"
        time="1d"
        content="We selected the best tech projects to find you the ideal job."
      />


      <FeedPost
        name="Senior Backend Developers"
        role="Suggested"
        time="1d"
        content="We selected the best tech projects to find you the ideal job."
      />
    </Stack>
  );
}
