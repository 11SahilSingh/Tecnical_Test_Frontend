import { Box,Typography,Button,TextField } from "@mui/material";
import axios from "axios";
import { useState } from "react";
export default function QuestionCard(props){

    const [edit,setEdit] = useState(false);
    const [questionName,setQuestionName] = useState("");
    const [questionDesc,setQuestionDesc] = useState("");
    const [questionType,setQuestionType] = useState("");
    const [questionScore,setQuestionScore] = useState(0);

    const [editQuestion,setEditQuestion] = useState({});

    function handleEdit(){
        setEdit(true);
        setEditQuestion({...props.data});
    }

    function handleSubmit(){
        axios.put(`http://localhost:8080/technicalTestController/updateQuestion`,editQuestion
        ).then(()=>{
            setEdit(false);
        })
    }

        function handleDelete(questionPkId){
        
        axios.delete(`http://localhost:8080/technicalTestController/deleteQuestion?questionPkId=${questionPkId}`,{

        })
    }

    return(
        <>
        {edit &&
        <Box sx={{ border: 1, borderRadius: 2, p: 3, maxWidth: 400, mx: 'auto', display: 'flex', flexDirection: 'column', gap: 2, }}>
            <TextField label="Question Name" value={editQuestion.questionName || ""} name="" size="small" sx={{margin:0.5}} onChange={(e)=>setEditQuestion({...editQuestion,questionName:e.target.value})}></TextField>            
            <TextField label="Question Desc" value={editQuestion.questionDesc || ""} size="small" sx={{margin:0.5}} onChange={(e)=>setEditQuestion({...editQuestion,questionDesc:e.target.value})}></TextField>
            <TextField label="Question score" value={editQuestion.questionScore || ""} size="small" sx={{margin:0.5}} onChange={(e)=>setEditQuestion({...editQuestion,questionScore:e.target.value})}></TextField>
            <TextField label="Question type" value={editQuestion.questionType || ""} size="small" sx={{margin:0.5}} onChange={(e)=>setEditQuestion({...editQuestion,questionType:e.target.value})}></TextField>                      
            <Button variant="contained" size="small" onClick={()=>handleSubmit()} >DONE</Button>
            <Button variant="contained" color="error" size="small" onClick={()=>{setEdit(false)}}>CANCEL</Button>
        </Box>}

        {!edit &&
        <Box sx={{background:'#daeeffff',border:1,borderRadius:1,p:1,marginTop: 2}}>
            <Typography>Question Name : {props?.data?.questionName} </Typography>
            <Typography>Question Desc : {props?.data?.questionDesc} </Typography>
            <Typography>Question score : {props?.data?.questionScore} </Typography>
            <Button variant="contained" color="error" size="small" onClick={()=>{handleDelete(props?.data?.questionPkId)}}>DELETE</Button>
            <Button sx={{marginLeft:2}} variant="contained"  size="small" onClick={()=>{handleEdit()}}>EDIT</Button>
        </Box>}
        </>
    );
}