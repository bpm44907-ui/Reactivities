import { List, ListItem, ListItemText, Typography, Box } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [activities, setActivities] = useState<Activity[]>([]);

  // Hardcoded sub-lists for Future and Past activities
  const futureActivities = [
    "Future Activity 1",
    "Future Activity 2",
    "Future Activity 3",
  ];

  const pastActivities = [
    "Past Activity 1",
    "Past Activity 2",
    "Past Activity 3",
    "Past Activity 4",
    "Past Activity 5",
    "Past Activity 6",
    "Past Activity 7",
    "Past Activity 8",
  ];
useEffect(() => {
   axios.get<Activity[]>('https://localhost:5001/api/activities')
     .then(response => setActivities(response.data))

    return () => {}
  }, [])

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f4f4f4' }}>
      {/* Dark Blue Header Banner */}
      <Box 
        sx={{ 
          bgcolor: '#182538', // Dark blue background
          color: 'white',      // Title text in white
          p: 3, 
          mb: 3 
        }}
      >
        <Typography variant='h3' sx={{ fontWeight: 'bold' }}>
          Reactivities
        </Typography>
      </Box>

      {/* Main Content Area */}
      <Box sx={{ px: 3 }}>
        {/* Future Activities Sublist */}
        <Typography variant="h5" sx={{ mt: 2, mb: 1, fontWeight: 'bold', color: '#182538' }}>
          Future Activities
        </Typography>
        <List disablePadding>
          {futureActivities.map((activity, index) => (
            <ListItem key={index} disableGutters sx={{ py: 0.5 }}>
              <ListItemText primary={activity} />
            </ListItem>
          ))}
        </List>

        {/* Past Activities Sublist */}
        <Typography variant="h5" sx={{ mt: 4, mb: 1, fontWeight: 'bold', color: '#182538' }}>
          Past Activities
        </Typography>
        <List disablePadding>
          {pastActivities.map((activity, index) => (
            <ListItem key={index} disableGutters sx={{ py: 0.5 }}>
              <ListItemText primary={activity} />
            </ListItem>
          ))}
        </List>
      </Box>
    </Box>
  );
}

export default App;
