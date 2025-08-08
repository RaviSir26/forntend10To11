import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// Read Data
export const readData = createAsyncThunk('read', async()=>{
    let response = await fetch('http://localhost:4000/api/students');

    try{
        let data = await response.json();
        return data;
    }
    catch(error){
        console.log(error.message);
    }
});

// Insert Data
export const insertData = createAsyncThunk('insert', async(data)=>{
    let response = await fetch(`http://localhost:4000/api/students`,{
        method : "POST",
        headers : {
            "Content-Type": "application/json"
        },
        body : JSON.stringify(data)
    });

    try{
        let data = await response.json();
        return data;
    }
    catch(error){

        console.log(error.message);
    }
});

// Update Data
export const updateData = createAsyncThunk('update', async(data)=>{
    let response = await fetch(`http://localhost:3000/students/${data.id}`,{
        method : "PUT",
        headers : {
            "Content-Type": "application/json"
        },
        body : JSON.stringify(data)
    });

    try{
        let data = await response.json();
        return data;
    }
    catch(error){

        console.log(error.message);
    }
});

// Delete Data
export const deleteData = createAsyncThunk('delete', async(data)=>{
    let response = await fetch(`http://localhost:3000/students/${data.id}`,{
        method : "DELETE"
    });

    try{
        let data = await response.json();
        return data;
    }
    catch(error){

        console.log(error.message);
    }
});


export const CurdSlice = createSlice({
    name : "CURD",

    initialState : {
        isLoading: false,
        data : [],
        searchData : [],
        error: null
    },

    reducers:{
        searchUserData : (state, action)=>{
            state.searchData = action.payload
        }
    },

    extraReducers: (bulider)=>{
        // ReadData
        bulider.addCase(readData.pending, (state)=>{
            state.isLoading = true;
        });
        bulider.addCase(readData.fulfilled, (state, action)=>{
            state.isLoading = false;
            state.data = action.payload
        });
        bulider.addCase(readData.rejected, (state, action)=>{
            state.isLoading = false;
            state.error = action.payload
        });

        // CreateData
        bulider.addCase(insertData.pending, (state)=>{
            state.isLoading = true;
        });
        bulider.addCase(insertData.fulfilled, (state, action)=>{
            state.isLoading = false;
            state.data.push(action.payload);
        });
        bulider.addCase(insertData.rejected, (state, action)=>{
            state.isLoading = false;
            state.error = action.payload
        });

        // UpdateData
        bulider.addCase(updateData.pending, (state)=>{
            state.isLoading = true;
        });
        bulider.addCase(updateData.fulfilled, (state, action)=>{
            state.isLoading = false;
            const{id} = action.payload;
            state.data = state.data.map((value)=> value.id === id);
        });
        bulider.addCase(updateData.rejected, (state, action)=>{
            state.isLoading = false;
            state.error = action.payload
        });


        // DeleteData
        bulider.addCase(deleteData.pending, (state)=>{
            state.isLoading = true;
        });
        bulider.addCase(deleteData.fulfilled, (state, action)=>{
            state.isLoading = false;
            const{id} = action.payload;
            state.data = state.data.map((value)=> value.id === id);
        });
        bulider.addCase(deleteData.rejected, (state, action)=>{
            state.isLoading = false;
            state.error = action.payload
        });

    }

});

export default CurdSlice.reducer;
export const{ searchUserData } = CurdSlice.actions;