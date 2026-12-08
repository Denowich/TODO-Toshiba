import './App.css';
import Stack from '@mui/material/Stack';
import { useState } from 'react';
import { LoginForm } from './components/SignForm/LoginForm';
import { RegistrationForm } from './components/SignForm/RegistrationForm';

function App() {
  const [user, setUser] = useState(true);

  return (
    <Stack
      direction='row'
      sx={{
        justifyContent: 'center',
      }}
    >
      {user ? <LoginForm setUser={setUser} /> : <RegistrationForm setUser={setUser} />}
    </Stack>
  );
}
export default App;
