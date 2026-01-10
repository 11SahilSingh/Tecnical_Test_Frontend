import { Typography, Button, Box, TextField } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
export default function SectionCard(props) {
    console.log("in section card", props)
    const [edit, setEdit] = useState(false);
    const [editSection,setEditSection]= useState({});
    
    function handleDelete(sectionPkId) {
        axios.delete(`http://localhost:8080/technicalTestController/deleteSection?sectionPkId=${sectionPkId}`)
    }

    function handleSubmit(){
        axios.put(`http://localhost:8080/technicalTestController/updateSection`,editSection
        ).then(()=>{
            setEdit(false);
        })
    }

    function handleEdit() {
         setEditSection({...props.data})
        setEdit(true);
    }
  
    return (
        <>
            {
                edit &&
                <Box sx={{ border: 1, borderRadius: 2, p: 3, maxWidth: 400, mx: 'auto', display: 'flex', flexDirection: 'column', gap: 2, }} onClick={(e)=>e.stopPropagation()}>
                    <TextField label="Section Name" value={editSection.sectionName || ""} size="small" sx={{ margin: 0.5 }}   onChange={(e)=>setEditSection({...editSection,sectionName:e.target.value})} ></TextField>
                    <TextField label="Toal Questions" value={editSection.totalQuestions || ""} size="small" sx={{ margin: 0.5 }} onChange={(e)=>setEditSection({...editSection,totalQuestions:e.target.value})}></TextField>
                    <Button variant="contained" size="small" onClick={() => {handleSubmit() }}>DONE</Button>
                    <Button variant="contained" color="error" size="small" onClick={() => { setEdit(false) }}>CANCEL</Button>
                </Box>
            }

            {
                !edit &&
                <Box sx={{ background: '#daeeffff', border: 1, borderRadius: 1, p: 1, marginTop: 2 }}>
                    <Typography>Section Name : {props?.data?.sectionName} </Typography>
                    <Typography>Total Questions : {props?.data?.totalQuestions}</Typography>
                    <Button variant="contained" color="error" size="small" onClick={(e) => { e.stopPropagation(); handleDelete(props?.data?.sectionPkId) }}>DELETE</Button>
                    <Button sx={{ marginLeft: 2 }} variant="contained" size="small" onClick={(e) => { e.stopPropagation(); handleEdit(props?.data?.sectionPkId) }}>EDIT</Button>
                </Box>
            }
        </>
    );
}
