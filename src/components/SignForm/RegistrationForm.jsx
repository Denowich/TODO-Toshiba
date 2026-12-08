import { Button, Stack, TextField, Typography } from '@mui/material';
import { useState } from 'react';

export const RegistrationForm = (props) => {
  const [data, setData] = useState('');
  const [pass, setPass] = useState('');

  const handleLoginChange = (e) => {
    setData(e.target.value);
  };

  const handlePassChange = (e) => {
    setPass(e.target.value);
  };

  const handleLoginClick = () => {
    props.setUser(true);
  };

  return (
    <div>
      <Stack spacing={2}>
        <Typography variant='h3' gutterBottom>
          Регистрация в сервисе
        </Typography>

        <Typography variant='subtitle1' gutterBottom>
          Есть аккаунт?
          <Button variant='contained'>Войти</Button>
        </Typography>

        <TextField
          id='login'
          label='Login'
          variant='standard'
          onChange={handleLoginChange}
          value={data}
        />
        <TextField
          id='password'
          label='Password'
          variant='standard'
          type='password'
          autoComplete='current-password'
          onChange={handlePassChange}
          value={pass}
        />

        <Button variant='contained' onClick={handleLoginClick}>
          Зарегистрироваться
        </Button>
      </Stack>
    </div>
  );
};
