import { Button, Box, TextField, MenuItem, Checkbox } from "@mui/material";
import { useEffect, useState } from "react";
import axios from "axios";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import IconButton from "@mui/material/IconButton";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import { useParams } from 'react-router-dom';
import QuestionCard from "./QuestionCard";



export default function Question(props) {
    const sectionData = useParams();
    
    const [add, setAdd] = useState(false);
    const [questionName, setQuestionName] = useState("");
    const [questionDesc, setQuestionDesc] = useState("");
    const [questionType, setQuestionType] = useState("One Linear");
    const [questionScore, setQuestionScore] = useState(0);
    const [questionList,setQuestionList] = useState([]);
    const getQuestions = async () => {
        const response = await axios.get(`http://localhost:8080/technicalTestController/getQuestion?questionPkId=null&sectionFkId=${sectionData.sectionId}`)
        .then((res)=>{
            setQuestionList(res?.data);
        })
    }

    useEffect(()=>{
        getQuestions()
    
    },[])

    

    const [answerList, setAnswerList] = useState([{
        answerText: null,
        isCorrectAnswer: false,
        flag: "ADD"
    }]);

    const [options, setOptions] = useState([""]);

    function postQuestion() {
        axios.post(`http://localhost:8080/technicalTestController/postQuestion`, {
            questionName: questionName,
            questionDesc: questionDesc,
            questionType: questionType,
            questionScore: questionScore
        }).then(() => {
            setAdd(false);
        })
    }

    const saveQuestion = async () => {
     const res=await  axios.post(`http://localhost:8080/technicalTestController/saveQuestion`, {
            questionPkId: null,
            questionName: questionName,
            questionDesc: questionDesc,
            questionType: questionType,
            sectionFkId: sectionData.sectionId,
            questionScore: 10,
            flag: "ADD",
            answers: answerList
        })
        console.log("res",res)
    }

    const handleChangeSelect = (event) => {
        console.log(event.target.value)
        setQuestionType(event.target.value);
    };

    const handleChange = (index, value) => {
        const updated = [...answerList];
        updated[index].answerText = value;
        setAnswerList(updated);
    };
    const handleCheckChange = (index) => {
        const updated = [...answerList];
        updated[index].isCorrectAnswer = !updated[index].isCorrectAnswer;
        setAnswerList(updated);
    };

    const addOption = () => {
        setAnswerList([
            ...answerList,
            {
                answerText: "",
                isCorrectAnswer: false,
                flag: "ADD"
            }
        ]);
    };

    const removeOption = (index) => {
        const updated = answerList.filter((_, i) => i !== index);
        setAnswerList(updated);
    };
    return (
        <>
            <Button onClick={() => setAdd(true)}>ADD</Button>
            {

                add &&
                <Box component="form" sx={{ border: 1, borderRadius: 2, p: 3, maxWidth: 400, mx: 'auto', display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <TextField label="Question Name" variant="outlined" fullWidth id="testName" onChange={(e) => setQuestionName(e.target.value)} />
                    <TextField label="Question Description" variant="outlined" fullWidth id="totalMarks" onChange={(e) => setQuestionDesc(e.target.value)} />

                    <select label="Question type" value={questionType} onChange={handleChangeSelect} style={{ "height": "50px", "borderRadius": "4px" }}>
                        <option value={"Single Line"} name="questionType">Single Line</option>
                        <option value={"Single Choice"} name="questionType">Single Choice</option>
                        <option value={"Multiple Choice"} name="questionType">Multiple Choice</option>
                        <option value={"Radio Button"} name="questionType" >Radio Button</option>
                    </select>
                    <Box>
                        {answerList.map((opt, i) => (
                            <Box key={i} display="flex" alignItems="center" gap={1} mt={2}>
                                <TextField
                                    label={`Option ${i + 1}`}
                                    variant="outlined"
                                    fullWidth
                                    value={opt.answerText}
                                    onChange={(e) => handleChange(i, e.target.value)}
                                />

                                {/* Plus button only on last option */}
                                {i === answerList.length - 1 && (
                                    <IconButton color="primary" onClick={addOption}>
                                        <AddCircleOutlineIcon />
                                    </IconButton>
                                )}

                                {/* Minus button (min 2 options) */}
                                {answerList.length > 1 && (
                                    <IconButton color="error" onClick={() => removeOption(i)}>
                                        <RemoveCircleOutlineIcon />
                                    </IconButton>
                                )}

                                <Checkbox
                                    checked={opt.isCorrectAnswer}
                                    onChange={() => handleCheckChange(i)}
                                    color="primary"
                                />
                            </Box>
                        ))}
                    </Box>
                    <TextField label="Question Score" variant="outlined" fullWidth id="totalMarks" onChange={(e) => setQuestionScore(e.target.value)} />
                    <Button variant="contained" type="submit" onClick={() => { saveQuestion() }}>SUBMIT</Button>
                </Box>
            }
            {
                console.log("----------------------------",questionList)
            }
            
            {
                questionList.length>0 && questionList.map((d)=>{
                    return <Box><QuestionCard data={d}/></Box>
                })
            }

        </>
    );
}