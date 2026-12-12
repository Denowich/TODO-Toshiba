import { LoginForm } from './LoginForm';

export const SignForm = (props) => {
  return (
    <div>
      <LoginForm setUser={props.setUser} />
    </div>
  );
};
