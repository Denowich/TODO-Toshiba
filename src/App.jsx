import './App.css';
import Stack from '@mui/material/Stack';
import { useState } from 'react';
import { SignForm } from './components/SignForm/SignForm';
import { HomePage } from './components/Home/HomePage';

function App() {
  const [user, setUser] = useState();

  return (
    <Stack
      direction='row'
      sx={{
        justifyContent: 'center',
      }}
    >
      {user ? <HomePage username={user} /> : <SignForm setUser={setUser} />}
    </Stack>
  );
}
export default App;
