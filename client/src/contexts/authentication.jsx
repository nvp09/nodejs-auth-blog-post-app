import React, { useState } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

const AuthContext = React.createContext();

function AuthProvider(props) {
  const navigate = useNavigate();

  const [state, setState] = useState({
    loading: null,
    error: null,
    user: null,
  });

  const login = async (formData) => {
    // 🐨 Todo: Exercise #4
    //  ให้เขียน Logic ของ Function `login` ตรงนี้
    //  Function `login` ทำหน้าที่สร้าง Request ไปที่ API POST /login
    //  ที่สร้างไว้ด้านบนพร้อมกับ Body ที่กำหนดไว้ในตารางที่ออกแบบไว้

    try {
      setState((prev) => ({ ...prev, loading: true, error: null }));

      const response = await axios.post(
        "http://localhost:4000/auth/login",   // ส่งไป Backend
        formData
      );

      const token = response.data.token;

      localStorage.setItem("token", token);

      const decoded = jwtDecode(token);

      setState({
        loading: false,
        error: null,
        user: decoded,
      });

      navigate("/");
    } catch (error) {
      setState({
        loading: false,
        error: "Invalid username or password",
        user: null,
      });
    }
  };

  const register = async (formData) => {
    // 🐨 Todo: Exercise #2
    //  ให้เขียน Logic ของ Function `register` ตรงนี้
    //  Function register ทำหน้าที่สร้าง Request ไปที่ API POST /register
    //  ที่สร้างไว้ด้านบนพร้อมกับ Body ที่กำหนดไว้ในตารางที่ออกแบบไว้
  
    try {
      setState((prev) => ({ ...prev, loading: true, error: null }));
  
      await axios.post("http://localhost:4000/auth/register", formData);
  
      setState((prev) => ({
        ...prev,
        loading: false,
        error: null,
      }));
  
      // สมัครเสร็จให้ไปหน้า login
      navigate("/login");
    } catch (error) {
      setState({
        loading: false,
        error: "Register failed",
        user: null,
      });
    }
  };
  

  const logout = () => {
    // 🐨 Todo: Exercise #7
    //  ให้เขียน Logic ของ Function `logout` ตรงนี้
    //  Function logout ทำหน้าที่ในการลบ JWT Token ออกจาก Local Storage
  
    localStorage.removeItem("token");
  
    setState({
      loading: null,
      error: null,
      user: null,
    });
  
    navigate("/login");
  };
  
  const isAuthenticated = Boolean(localStorage.getItem("token"));

  return (
    <AuthContext.Provider
      value={{ state, login, logout, register, isAuthenticated }}
    >
      {props.children}
    </AuthContext.Provider>
  );
}

const useAuth = () => React.useContext(AuthContext);

export { AuthProvider, useAuth };
