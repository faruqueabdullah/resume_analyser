import axios from 'axios';

const api = axios.create({
  baseURL: "http://localhost:5000",
  withCredentials: true
})

export const loginUser = async ({ email, password }) => {

  try {
    const response = await api.post('/login', { email, password })
    return response.data
  } catch (error) {
    return Promise.reject({
      message: error.response.data.message || 'something went wrong while login'
    })
  }
}

export const registerUser = async ({ username, email, password }) => {

  try {
    const response = await api.post('/register', { username, email, password })
    return response.data
  } catch (error) {
    return Promise.reject({
      message: error.response.data.message || 'something went wrong while register'
    })
  }
}

export const logout = async () => {
  try {
    const response = await api.get('/logout')
    return response.data
  } catch (error) {
    console.log(error.response.data.message)
  }
}

export const getme = async () => {
  try {
    const response = await api.get('/getme')
    return response.data
  } catch (error) {
    return Promise.reject({
      message: error.response.data.message || 'something went wrong while fetching getme.'
    })
  }
}