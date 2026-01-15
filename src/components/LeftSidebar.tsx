import Stack from "@mui/material/Stack";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";

export default function LeftSidebar() {
  return (
    <Stack spacing={2} sx={{ position: "sticky", top: 80 }}>
      <Paper sx={{ p: 2 }}>
        <Stack spacing={2} alignItems="center">
          <Avatar sx={{ width: 80, height: 80 }}>U</Avatar>
          <Box textAlign="center">
            <Typography variant="h6">User Name</Typography>
            <Typography variant="body2" color="text.secondary">
              Software Engineer
            </Typography>
          </Box>
          <Button variant="outlined" fullWidth>
            View Profile
          </Button>
        </Stack>
      </Paper>
        <Card>
          <CardContent>
            <Typography variant="subtitle1">Manage my network</Typography>
            <Divider sx={{ my: 1 }} />

            <List>
              <ListItem>
                <ListItemText primary="Saved items" />
              </ListItem>
              <ListItem>
                <ListItemText primary="Groups" />
              </ListItem>
              <ListItem>
                <ListItemText primary="Events" />
              </ListItem>
              <ListItem>
                <ListItemText primary="Newsletters" />
              </ListItem>
            </List>
          </CardContent>
        </Card>
    </Stack>
  );
}
