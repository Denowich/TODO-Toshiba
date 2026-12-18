import { Button, Stack, TextField, Typography } from '@mui/material';
import { useSnackbar } from 'notistack';
import { useState } from 'react';

export const LoginForm = (props) => {
  const [data, setData] = useState('');
  const [pass, setPass] = useState('');

  const { enqueueSnackbar } = useSnackbar();

  const handleLoginChange = (e) => {
    setData(e.target.value);
  };

  const handlePassChange = (e) => {
    setPass(e.target.value);
  };

  const handleLoginClick = () => {
    if ((data == 'aaa') & (pass == 'zzz')) {
      props.setUser(enqueueSnackbar('Hello, Admin!', { variant: 'success' }));
    } else {
      enqueueSnackbar('Неверный логин или пароль !', { variant: 'error' });
    }
  };

  return (
    <div>
      <Stack spacing={2}>
        <Typography variant='h2' gutterBottom>
          Войти в сервис
        </Typography>

        <Typography variant='subtitle1' gutterBottom>
          Нет аккаунта?
          <Button variant='contained'>Зарегистрироваться</Button>
        </Typography>

        <TextField
          id='login'
          label='Login'
          variant='standard'
          value={data}
          onChange={handleLoginChange}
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
          Войти
        </Button>
      </Stack>
    </div>
  );
};
