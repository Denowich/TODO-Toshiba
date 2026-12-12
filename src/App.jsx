import './App.css';
import Stack from '@mui/material/Stack';
import { useState } from 'react';
import { SignForm } from './components/SignForm/SignForm';

function App() {
  const [user, setUser] = useState();

  return (
    <Stack
      direction='row'
      sx={{
        justifyContent: 'center',
      }}
    >
      {user ? <div>{user.name}</div> : <SignForm setUser={setUser} />}
    </Stack>
  );
}
export default App;
