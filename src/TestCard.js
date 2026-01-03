import { Typography,Button, Box, TextField } from "@mui/material";
import axios from "axios";
import { useEffect,useState } from "react";
export default function TestCard(props){
    
    const [edit,setEdit] = useState(false);

    function handleDelete(admTestPkId){
            axios.delete(`http://localhost:8080/technicalTestController/deleteAdmTest?admTestPkId=${admTestPkId}`)
    }

    function handleEdit(admTestPkId){
        setEdit(true);
    }

    return(
        <>
        {
            edit &&
            <Box sx={{ border: 1, borderRadius: 2, p: 3, maxWidth: 400, mx: 'auto', display: 'flex', flexDirection: 'column', gap: 2, }}>
            <TextField label="Test Name" value={props?.data?.testName} size="small" sx={{margin:0.5}}></TextField>            
            <TextField label="Total Questions" value={props?.data?.totalQuestions} size="small" sx={{margin:0.5}}></TextField>            
            <TextField label="Duration" value={props?.data?.testDuration} size="small" sx={{margin:0.5}}></TextField>
            <TextField label="Total Marks" value={props?.data?.totalMarks} size="small" sx={{margin:0.5}}></TextField>
            <TextField label="Cutoff Marks" value={props?.data?.cutOffMarks} size="small" sx={{margin:0.5}}></TextField>            
            <Button variant="contained" size="small" onClick={()=>{handleEdit(props?.data?.admTestPkId)}}>DONE</Button>
            <Button variant="contained" color="error" size="small" onClick={()=>{setEdit(false)}}>CANCEL</Button>
            </Box>
        }

        {   
            !edit &&
            <Box sx={{background:'#daeeffff',border:1,borderRadius:1,p:1,marginTop: 2}}>
            <Typography>Test Name : {props?.data?.testName} </Typography>
            <Typography>Total Questions : {props?.data?.totalQuestions}</Typography>
            <Typography>Duration: {props?.data?.testDuration}</Typography>
            <Button variant="contained" color="error" size="small" onClick={()=>{handleDelete(props?.data?.admTestPkId)}}>DELETE</Button>
            <Button sx={{marginLeft:2}} variant="contained"  size="small" onClick={()=>{handleEdit(props?.data?.admTestPkId)}}>EDIT</Button>
            </Box>
        }
        </>
    );
}
