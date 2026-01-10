import { Typography, Button, Box, TextField } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
export default function TestCard(props) {

    const [editData, setEditData] = useState({});
    const [edit, setEdit] = useState(false);

    function handleDelete(admTestPkId) {
        axios.delete(`http://localhost:8080/technicalTestController/deleteAdmTest?admTestPkId=${admTestPkId}`)
    }

    function handleSubmit(admTestPkId){
        axios.put(`http://localhost:8080/technicalTestController/updateAdmTest`,editData
        ).then(()=>{
            setEdit(false)
        })
    }

    function handleEdit() {
        setEditData({ ...props.data });
        setEdit(true);
    }


    return (
        <>
            {
                edit &&
                <Box sx={{ border: 1, borderRadius: 2, p: 3, maxWidth: 400, mx: 'auto', display: 'flex', flexDirection: 'column', gap: 2, }} onClick={(e) => e.stopPropagation()}>
                    <TextField label="Test Name" value={editData.testName || ""} size="small" sx={{ margin: 0.5 }} onChange={(e) => setEditData({ ...editData, testName: e.target.value })}></TextField>
                    <TextField label="Total Questions" value={editData.totalQuestions || ""} size="small" sx={{ margin: 0.5 }} onChange={(e) => setEditData({ ...editData, totalQuestions: e.target.value })}></TextField>
                    <TextField label="Duration" value={editData.testDuration || ""} size="small" sx={{ margin: 0.5 }} onChange={(e) => setEditData({ ...editData, testDuration: e.target.value })} ></TextField>
                    <TextField label="Total Marks" value={editData.totalMarks || ""} size="small" sx={{ margin: 0.5 }} onChange={(e) => setEditData({ ...editData, totalMarks: e.target.value })} ></TextField>
                    <TextField label="Cutoff Marks" value={editData.cutOffMarks || ""} size="small" sx={{ margin: 0.5 }} onChange={(e) => setEditData({ ...editData, cutOffMarks: e.target.value })}></TextField>
                    <Button variant="contained" size="small" onClick={(e) => { e.stopPropagation(); handleSubmit(editData.admTestPkId) }}>DONE</Button>
                    <Button variant="contained" color="error" size="small" onClick={(e) => { e.stopPropagation(); setEdit(false) }}>CANCEL</Button>
                </Box>
            }

            {
                !edit &&
                <Box sx={{ background: '#daeeffff', border: 1, borderRadius: 1, p: 1, marginTop: 2 }}  
                >
                    <Typography>Test Name : {props?.data?.testName} </Typography>
                    <Typography>Total Questions : {props?.data?.totalQuestions}</Typography>
                    <Typography>Duration: {props?.data?.testDuration}</Typography>
                    <Button variant="contained" color="error" size="small" onClick={(e) => { e.stopPropagation(); handleDelete(props?.data?.admTestPkId) }}>DELETE</Button>
                    <Button sx={{ marginLeft: 2 }} variant="contained" size="small" onClick={(e) => {e.stopPropagation(); handleEdit() }}>EDIT</Button>
                </Box>
            }
        </>
    );
}
