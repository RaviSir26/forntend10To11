import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// Register User
export const register = createAsyncThunk('register', async (formData) => {
    // console.log(formData)
    try {
        let response = await fetch(`https://backend10to11.onrender.com/users/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });

        let data = await response.json();
        if (response.ok) {
            alert('Your Registration Successfully...');
        }
        else {
            alert(data.message || "Registration Failed");
        }
        return data;
    }
    catch (error) {
        console.log(error.message);
    }
});

// Login Data
export const loginUser = createAsyncThunk('insert', async (formData) => {
    // console.log(formData);
    try {
        let response = await fetch(`https://backend10to11.onrender.com/users/login`, {
            method: "POST",
            body: JSON.stringify(formData),
            headers: {
                "Content-Type": "application/json"
            }
        });

        let data = await response.json();
        if (data.jwtToken) {
            // Token ko localStorage me save karo
            localStorage.setItem("token", data.jwtToken);
        }
        return data;
    }
    catch (error) {
        console.log(error.message);
    }
});


export const UserAuthSlice = createSlice({
    name: "AUTH",

    initialState: {
        isLoading: false,
        user: null,
        token: localStorage.getItem("token") || null,
        error: null
    },

    extraReducers: (bulider) => {

        // Register User
        bulider.addCase(register.pending, (state) => {
            state.isLoading = true;
        });
        bulider.addCase(register.fulfilled, (state, action) => {
            state.isLoading = false;
            state.user = action.payload.user || null;
        });
        bulider.addCase(register.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload
        });

        // Login User
        bulider.addCase(loginUser.pending, (state) => {
            state.isLoading = true;
        });
        bulider.addCase(loginUser.fulfilled, (state, action) => {
            state.isLoading = false;
            state.user = action.payload.user;
            state.token = action.payload.jwtToken;
        });
        bulider.addCase(loginUser.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload
        });

    }
});

export default UserAuthSlice.reducer;
