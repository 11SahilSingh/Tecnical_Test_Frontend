import { Typography,Button, Box, TextField } from "@mui/material";
import axios from "axios";
import { useEffect,useState } from "react";
export default function SectionCard(props){
    console.log("in section card", props)
    const [edit,setEdit] = useState(false);

    function handleDelete(sectionPkId){
            axios.delete(`http://localhost:8080/technicalTestController/deleteSection?sectionPkId=${sectionPkId}`)
    }

    function handleEdit(admTestPkId){
        setEdit(true);
    }

    return(
        <>
        {
            edit &&
            <Box sx={{ border: 1, borderRadius: 2, p: 3, maxWidth: 400, mx: 'auto', display: 'flex', flexDirection: 'column', gap: 2, }}>
            <TextField label="Test Name" value={props?.data?.sectionName} size="small" sx={{margin:0.5}}></TextField>            
            <TextField label="Total Questions" value={props?.data?.totalQuestions} size="small" sx={{margin:0.5}}></TextField>                        
            <Button variant="contained" size="small" onClick={()=>{handleEdit(props?.data?.admTestPkId)}}>DONE</Button>
            <Button variant="contained" color="error" size="small" onClick={()=>{setEdit(false)}}>CANCEL</Button>
            </Box>
        }

        {   
            !edit &&
            <Box sx={{background:'#daeeffff',border:1,borderRadius:1,p:1,marginTop: 2}}>
            <Typography>Section Name : {props?.data?.sectionName} </Typography>
            <Typography>Total Questions : {props?.data?.totalQuestions}</Typography>
            <Button variant="contained" color="error" size="small" onClick={()=>{handleDelete(props?.data?.sectionPkId)}}>DELETE</Button>
            <Button sx={{marginLeft:2}} variant="contained"  size="small" onClick={()=>{handleEdit(props?.data?.sectionPkId)}}>EDIT</Button>
            </Box>
        }
        </>
    );
}
