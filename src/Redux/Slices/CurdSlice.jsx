import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// Token getter function
const getToken = localStorage.getItem("token");
// console.log(getToken);

// Read Data
export const readData = createAsyncThunk('read', async (_, { rejectWithValue }) => {
    try {
        let response = await fetch('https://backend10to11.onrender.com/students', {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${getToken}`
            }
        });


        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || response.status)
        }
        return await response.json();

    }
    catch (error) {
        return rejectWithValue(error.message);
    }
});

// Insert Data
export const insertData = createAsyncThunk('insert', async (formData, { rejectWithValue }) => {

    try {
        let response = await fetch('https://backend10to11.onrender.com/students/', {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${getToken}`
            },
            body: formData
        });
        return await response.json();
    }
    catch (error) {
        return rejectWithValue(error.message);
    }
});

// Update Data
export const updateData = createAsyncThunk('update', async ({ id, formData }) => {

    let response = await fetch(`https://backend10to11.onrender.com/students/${id}`, {
        method: "PUT",
        headers: {
            "Authorization": `Bearer ${getToken}`,
            // "Content-Type": "application/json"
        },
        body: formData
    });

    try {
        let data = await response.json();
        return data;
    }
    catch (error) {
        console.log(error.message);
    }
});

// Delete Data
export const deleteData = createAsyncThunk('delete', async (data) => {
    let response = await fetch(`https://backend10to11.onrender.com/students/${data._id}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${getToken}`,
        }
    });

    try {
        let data = await response.json();
        return data;
    }
    catch (error) {

        console.log(error.message);
    }
});


export const CurdSlice = createSlice({
    name: "CURD",

    initialState: {
        isLoading: false,
        data: [],
        searchData: [],
        error: null
    },

    reducers: {
        searchUserData: (state, action) => {
            state.searchData = action.payload
        }
    },

    extraReducers: (bulider) => {
        // ReadData
        bulider.addCase(readData.pending, (state) => {
            state.isLoading = true;
        });
        bulider.addCase(readData.fulfilled, (state, action) => {
            state.isLoading = false;
            state.data = action.payload
        });
        bulider.addCase(readData.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload
        });

        // CreateData
        bulider.addCase(insertData.pending, (state) => {
            state.isLoading = true;
        });
        bulider.addCase(insertData.fulfilled, (state, action) => {
            state.isLoading = false;
            state.data.push(action.payload);
        });
        bulider.addCase(insertData.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload
        });

        // UpdateData
        bulider.addCase(updateData.pending, (state) => {
            state.isLoading = true;
        });
        bulider.addCase(updateData.fulfilled, (state, action) => {
            state.isLoading = false;
            const { id } = action.payload;
            state.data = state.data.map((value) => value._id == id);
        });
        bulider.addCase(updateData.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload
        });

        // DeleteData
        bulider.addCase(deleteData.pending, (state) => {
            state.isLoading = true;
        });
        bulider.addCase(deleteData.fulfilled, (state, action) => {
            state.isLoading = false;
            const { id } = action.payload;
            state.data = state.data.map((value) => value._id === id);
        });
        bulider.addCase(deleteData.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload
        });
    }
});

export default CurdSlice.reducer;
export const { searchUserData } = CurdSlice.actions;