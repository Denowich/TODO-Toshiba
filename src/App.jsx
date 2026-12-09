import './App.css';
import Stack from '@mui/material/Stack';
import { useState } from 'react';
import { SignForm } from './components/SignForm/SignForm';

function App() {
  const [user, setUser] = useState(true);

  return (
    <Stack
      direction='row'
      sx={{
        justifyContent: 'center',
      }}
    >
      <SignForm />
    </Stack>
  );
}
export default App;
