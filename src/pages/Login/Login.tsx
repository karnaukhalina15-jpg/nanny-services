import { useNavigate } from "react-router-dom";
import LoginForm from "../../components/LoginForm/LoginForm";

const Login = () => {
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate("/nannies");
  };

  return (
    <main>
      <LoginForm onSuccess={handleSuccess} />
    </main>
  );
};

export default Login;
