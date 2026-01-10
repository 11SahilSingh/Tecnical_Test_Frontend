import { Box,Typography,Button,TextField } from "@mui/material";
import axios from "axios";
import { useState } from "react";
export default function QuestionCard(props){

    const [edit,setEdit] = useState(false);
    const [questionName,setQuestionName] = useState("");
    const [questionDesc,setQuestionDesc] = useState("");
    const [questionType,setQuestionType] = useState("");
    const [questionScore,setQuestionScore] = useState(0);

    function handleEdit(questionPkId){
        setEdit(true);
         axios.put(`http://localhost:8080/technicalTestController/updateQuestion?questionPkId=${questionPkId}`,{
            questionName : questionName,
            questionDesc: questionDesc,
            questionType: questionType,
            questionScore: questionScore
        })
    }

        function handleDelete(questionPkId){
        console.log(questionPkId);
        axios.delete(`http://localhost:8080/technicalTestController/deleteQuestion?questionPkId=${questionPkId}`,{

        })
    }

    return(
        <>
        {edit &&
        <Box sx={{ border: 1, borderRadius: 2, p: 3, maxWidth: 400, mx: 'auto', display: 'flex', flexDirection: 'column', gap: 2, }}>
            <TextField label="Test Name" value={props?.data?.questionName} name="" size="small" sx={{margin:0.5}} onChange={(e)=>{setQuestionName(e.target.value)}}></TextField>            
            <TextField label="Question Desc" value={props?.data?.questionDesc} size="small" sx={{margin:0.5}} onChange={(e)=>{setQuestionDesc(e.target.value)}}></TextField>
            <TextField label="Total Questions" value={props?.data?.questionScore} size="small" sx={{margin:0.5}} onChange={(e)=>{setQuestionType(e.target.value)}}></TextField>
            <TextField label="Total Questions" value={props?.data?.questionType} size="small" sx={{margin:0.5}} onChange={(e)=>{setQuestionName(e.target.value)}}></TextField>                      
            <Button variant="contained" size="small" onClick={()=>{handleEdit(props?.data?.questionPkId)}}>DONE</Button>
            <Button variant="contained" color="error" size="small" onClick={()=>{setEdit(false)}}>CANCEL</Button>
        </Box>}

        {!edit &&
        <Box sx={{background:'#daeeffff',border:1,borderRadius:1,p:1,marginTop: 2}}>
            <Typography>Question Name : {props?.data?.questionName} </Typography>
            <Typography>Question Desc : {props?.data?.questionDesc} </Typography>
            <Typography>Question score : {props?.data?.questionScore} </Typography>
            <Button variant="contained" color="error" size="small" onClick={()=>{handleDelete(props?.data?.questionPkId)}}>DELETE</Button>
            <Button sx={{marginLeft:2}} variant="contained"  size="small" onClick={()=>{handleEdit(props?.data?.questionPkId)}}>EDIT</Button>
        </Box>}
        </>
    );
}