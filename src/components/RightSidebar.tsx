import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import { Card, CardContent, List, ListItem, ListItemText } from "@mui/material";

function NewsItem({ title, meta }: { title: string; meta: string }) {
  return (
    <Stack spacing={0.5}>
      <Typography variant="body2">{title}</Typography>
      <Typography variant="caption" color="text.secondary">
        {meta}
      </Typography>
    </Stack>
  );
}

function JobItem({ role, location }: { role: string; location: string }) {
  return (
    <Stack direction="row" spacing={2} alignItems="center">
      <Avatar />
      <Box>
        <Typography variant="body2">{role}</Typography>
        <Typography variant="caption" color="text.secondary">
          {location}
        </Typography>
      </Box>
    </Stack>
  );
}

export default function RightSidebar() {
  return (
    <Stack spacing={2}>
      <Paper sx={{ p: 2 }}>
        <Typography variant="subtitle1">Today&apos;s news</Typography>
        <Divider sx={{ my: 2 }} />

        <Stack spacing={2}>
          <NewsItem
            title="Star Wars: Official Updates"
            meta="1h ago • 309 readers"
          />
          <NewsItem
            title="Prison enters lockdown"
            meta="12h ago • 202 readers"
          />
          <NewsItem
            title="Job interview process"
            meta="23h ago • 23,349 readers"
          />
          <NewsItem
            title="Business forced to close shops"
            meta="1h ago • 309 readers"
          />
        </Stack>

        <Button size="small" sx={{ mt: 2 }}>
          Read more
        </Button>
      </Paper>

      <Paper sx={{ p: 2 }}>
        <Typography variant="subtitle1">Jobs picked for you</Typography>
        <Divider sx={{ my: 2 }} />

        <Stack spacing={2}>
          <JobItem
            role="Junior Digital Designer"
            location="Bristol, United Kingdom"
          />
          <JobItem role="Senior Engineer" location="London, United Kingdom" />
        </Stack>

        <Button size="small" sx={{ mt: 2 }}>
          See more jobs
        </Button>
      </Paper>

      <Card>
        <CardContent>
          <Typography variant="h6">Today&apos;s puzzle games</Typography>
          <Divider />

          <List>
            <ListItem>
              <ListItemText
                primary="Zip #303"
                secondary="80 connections played"
              />
            </ListItem>
            <ListItem>
              <ListItemText
                primary="Mini Sudoku #156"
                secondary="22 connections played"
              />
            </ListItem>
            <ListItem>
              <ListItemText
                primary="Tango #464"
                secondary="16 connections played"
              />
            </ListItem>
          </List>
        </CardContent>
      </Card>
    </Stack>
  );
}
