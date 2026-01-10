import { Box, Button, TextField } from '@mui/material';
import axios from 'axios';
import { useEffect, useState } from 'react';
import SectionCard from './SectionCard';
import { Navigate, useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

function TestForm() {

    const navigate = useNavigate();

    const testdata = useParams(); 

    const [sectionName,setsectionName] = useState("");
    const [totalQuestions,setTotalQuestions] = useState(0);
    const [addSec,setAddSec] = useState(false);
    const [sectionList,setSectionList] =useState ([]);
    const [error,setError] = useState("");
    const [isLoading,setIsLoading]=useState(false);

    const  getSection = async () =>{
       const response = await  axios.get(`http://localhost:8080/technicalTestController/getSection?sectionPkId=null&admTestFkId=${testdata.admTestfkId}`)
        .then((res)=>{
          setSectionList(res?.data);
          setIsLoading(true)
        }).catch((err)=>{
          setError(err);
        })
    }

    useEffect(()=>{
       getSection();
    },[])

    const postSec = async () => { 
      setAddSec(false);
      const response = await axios.post(`http://localhost:8080/technicalTestController/postSection`,{
        sectionName:sectionName,
        totalQuestions:totalQuestions,
        admTestFkId:testdata.admTestfkId
      })
      if(response){
        getSection();
      }
    }

  return (
    <>
    <Button variant='contained' onClick={()=>{setAddSec(true)}}>ADD</Button>

    {
      addSec && <Box component="form" sx={{border: 1,borderRadius: 2,p: 3,maxWidth: 400,mx: 'auto',display: 'flex',flexDirection: 'column',gap: 2}}>
        <TextField label="Section Name"variant="outlined" fullWidth id="testName" onChange={(e)=>setsectionName(e.target.value)}/>
        <TextField label="Total Questions" variant="outlined" fullWidth id="totalMarks" onChange={(e)=>setTotalQuestions(e.target.value)}/>
        <Button variant="contained" type="submit" onClick={()=>{postSec()}}>SUBMIT</Button>
      </Box>
    }
  
    {
      sectionList.length>0 && sectionList.map((d)=>{
        return <Box sx={{cursor:'pointer'}} onClick={() => navigate(`/question/${d.sectionPkId}`)}><SectionCard data={d} key={d?.sectionPkId}/></Box>
      })                                    
      
    }
    </>
  );
}

export default TestForm;
