'use client';
// Login / register page, las mezclo para ahorrar, segun el teacher eran buenas practicas :)
import { useState } from "react";
import { login, register } from "@/lib/api/api";
import { setToken } from "@/lib/auth";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";

const validateEmail = (email: string): boolean => {
  return email.includes("@");
};

const LoginPage = () => {
  const router = useRouter();

  const [isLogin, setIsLogin] = useState<boolean>(true);

  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const [error, setError] = useState<string>("");

  const validateForm = (): boolean => {
    if (isLogin) {
      if (!email.trim()) {
        setError("El email es requerido.");
        return false;
      }
      if (!password.trim()) {
        setError("La contraseña es requerida.");
        return false;
      }
      return true;
    } else {
      if (!username.trim()) {
        setError("El nombre de usuario es requerido.");
        return false;
      }
      if (!email.trim()) {
        setError("El email es requerido.");
        return false;
      }
      if (!validateEmail(email)) {
        setError("Email no válido.");
        return false;
      }
      if (!password.trim()) {
        setError("La contraseña es requerida.");
        return false;
      }
      if (password.length < 6) // y no me pongo a poner validaciones de contraseñ porque no termino hasta mañana xd
      {
        setError("La contraseña debe tener al menos 6 caracteres.");
        return false;
      }
      return true;
    }
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      setError("");

      let data;

      if (isLogin) {
        data = await login(email, password);
      } else {
        data = await register(username, email, password);
      }

      const token = data.token || data.access_token || data.accessToken;

      if (!token) {
        setError("No se ha recibido token.");
        return;
      }

      setToken(token);
      router.push("/");
    } catch (e) {
      const error = e as AxiosError;

      if (error.response?.status === 409) {
        setError("Nombre de Usuario ya en uso.");
      } else if (error.response?.status === 404) {
        setError("Usuario no encontrado.");
      } else if (error.response?.status === 401) {
        setError("Credenciales incorrectas.");
      } else if (error.response?.status === 400) {
        const responseData = error.response?.data as any;
        if (responseData?.message) {
          setError(responseData.message);
        } else {
          setError("Email no válido o datos incorrectos.");
        }
      } else if (error.response?.status === 500) {
        const responseData = error.response?.data as any;
        setError(`Error del servidor: ${responseData?.message || "Intenta nuevamente."}`);
      } else if (error.code === "ECONNABORTED") {
        setError("Tiempo de espera agotado. Intenta nuevamente.");
      } else {
        setError(error.message || "Error desconocido.");
      }
    }
  };

// Reiniciar los datos ya escritos
  const handleToggleMode = () => {
    setError("");
    setUsername("");
    setEmail("");
    setPassword("");
    setIsLogin(!isLogin);
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>{isLogin ? "Iniciar sesión" : "Crear cuenta"}</h1>

        {!isLogin && (
          <input
            className="input"
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        )}

        <input
          className="input"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="error">{error}</p>}

        <button className="main-button auth-button" onClick={handleSubmit}>
          {isLogin ? "Entrar" : "Registrarme"}
        </button>

        <button
          className="secondary-button auth-button"
          onClick={handleToggleMode}
        >
          {isLogin ? "Crear cuenta nueva" : "Ya tengo cuenta"}
        </button>
      </div>
    </div>
  );
};

export default LoginPage;
