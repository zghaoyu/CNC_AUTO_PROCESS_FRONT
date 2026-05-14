import { Box, Button, Card, TextField } from "@mui/material"
import { styled } from "@mui/material/styles"
import { api } from ".."
import { useDispatch } from "react-redux"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import loginIcon from "../icons/login.svg"
import { CustomTokenObtainPair } from "../api/api"

const LoginContainer = styled(Box)(() => ({
    width: "100%",
    height: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
}))

const WelcomContainer = styled(Card)(() => ({
    width: "25%",
    height: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",

}))

const UserInfoContainer = styled(Card)(() => ({
    width: "25%",
    height: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "space-around",
    flexWrap: "wrap",
    padding: "0rem 3rem"
}))

const LofinTitle = styled(Box)(() => ({
    fontSize: "2rem",
    fontWeight: "bold",
    width: "100%",
    height: "30%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
}))

const UserInputContainer = styled(Box)(() => ({
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "space-around",
    flexWrap: "wrap",
    width: "100%",
    height: "50%",
}))

function Login() {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [userName, setUserName] = useState('')
    const [password, setPassword] = useState('')

    const handleLogin = () => {
        const userInfo: CustomTokenObtainPair = {
            username: userName,
            password: password,
        }
        
        dispatch({ type: 'login', payload: { userInfo: userInfo, navigate: navigate } })
    }

    const handleOnKeyDown = (e: any) => {
        if (e.code == 'Enter') handleLogin()
    }

    useEffect(() => {
        document.addEventListener('keydown', handleOnKeyDown)

        return () => {
            document.removeEventListener('keydown', handleOnKeyDown)
        }
    }, [userName, password])

    return (
        <LoginContainer sx={{}}>
            <WelcomContainer style={{ backgroundColor: "rgb(0, 106, 180)" }} >
                <img src={loginIcon} />
            </WelcomContainer>
            <UserInfoContainer>
                <LofinTitle>CNC自动加工系统</LofinTitle>
                <UserInputContainer>
                    <TextField
                        label="Uersname"
                        variant="standard"
                        value={userName}
                        onChange={(e) => { setUserName(e.target.value) }}
                        sx={{ width: "100%", height: "25%", margin: "0.5rem" }} />
                    <TextField
                        label="Password"
                        variant="standard"
                        type="password"
                        value={password}
                        onChange={(e) => { setPassword(e.target.value) }}
                        sx={{ width: "100%", height: "25%", margin: "0.5rem" }} />
                </UserInputContainer>
                <Box sx={{ width: "100%", height: "20%", textAlign: "center" }}>
                    <Button color="primary" variant="contained" onClick={handleLogin} sx={{ width: "40%" }}>登录</Button>
                </Box>
            </UserInfoContainer>
        </LoginContainer>
    )
}

export default Login