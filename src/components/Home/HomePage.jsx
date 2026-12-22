import { CheckBox } from '@mui/icons-material';
import { Button, Card, CardActions, CardContent, Typography } from '@mui/material';

export const HomePage = (props) => {
  return (
    <div>
      <div>{props.user}</div>
      <Card sx={{ minWidth: 275 }}>
        <CardContent>
          <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 36 }}>
            Todolist
          </Typography>

          <Typography sx={{ color: 'text.secondary', mb: 1.5 }}>Description</Typography>
        </CardContent>

        <CardActions>
          <CheckBox />
          <Typography variant='body2' sx={{ color: 'text.secondary', fontSize: 17 }}>
            Watch TV
          </Typography>

          <Button size='small' variant='contained' style={{ background: 'grey', color: 'white' }}>
            Edit
          </Button>
          <Button size='small' variant='contained' style={{ background: 'red', color: 'white' }}>
            Delete
          </Button>
        </CardActions>
      </Card>
    </div>
  );
};
