import { useNavigate } from "react-router-dom";
import RegisterForm from "../../components/RegisterForm/RegisterForm";

const Register = () => {
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate("/nannies");
  };

  return (
    <main>
      <RegisterForm onSuccess={handleSuccess} />
    </main>
  );
};

export default Register;
