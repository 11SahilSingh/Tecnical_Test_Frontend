import { Box, Button, TextField } from '@mui/material';
import { useState, useEffect } from 'react';
import axios from 'axios';
import TestCard from './TestCard';
import Section from './Section'
import { useNavigate } from 'react-router-dom';

function TestForm() {
  
  const navigate = useNavigate();
  const [testName, setTestName] = useState("");
  const [totalMarks, setTotalMarks] = useState(0);
  const [cuttOffMarks, setCuttOffMarks] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [duration, setDuration] = useState("");
  const [testForm, setTestform] = useState(false);

  const [dataList, setDataList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showSection, setShowSection] = useState(false);


  function getAdmTest() {
    axios.get('http://localhost:8080/technicalTestController/getAdmTest?admTestPkId=null')
      .then((response) => {
        setDataList(response.data);
        setLoading(false);
      }).catch((err) => {
        setError(err.message);
        setLoading(false);
      })
  }

  useEffect(() => {
    getAdmTest();
  }, [])

  const handleSubmit = async () =>  {
    setTestform(false)
    const response = await axios.post('http://localhost:8080/technicalTestController/postAdmTest', {
      admTestPkId: null,
      testName: testName,
      totalQuestions: parseInt(totalQuestions),
      totalMarks: parseInt(totalMarks),
      cutOffMarks: parseInt(cuttOffMarks),
      testDuration: duration
    })
    if(response){
       getAdmTest();
    }
  }

  return (
    <>
      <Button variant="contained" type="submit" size='small' onClick={(e) => setTestform(true)}>ADD TEST</Button>
      {
        testForm && <Box component="form" sx={{ border: 1, borderRadius: 2, p: 3, maxWidth: 400, mx: 'auto', display: 'flex', flexDirection: 'column', gap: 2, }}>
          <TextField label="Test Name" variant="outlined" fullWidth id="testName" onChange={(e) => setTestName(e.target.value)} />

          <TextField type='number' label="Total Questions" variant="outlined" fullWidth onChange={(e) => setTotalQuestions(e.target.value)} />

          <TextField type='number' label="Total Marks" variant="outlined" fullWidth onChange={(e) => setTotalMarks(e.target.value)} />

          <TextField type='number' label="Cutoff Marks" variant="outlined" fullWidth onChange={(e) => setCuttOffMarks(e.target.value)} />

          <TextField type='time' label="Duration" variant="outlined" fullWidth onChange={(e) => setDuration(e.target.value)} />

          <Button variant="contained" type="submit" onClick={(e) => { handleSubmit() }}>SUBMIT</Button>
          <Button variant="contained" color="error" onClick={(e) => {setTestform(false)}}>CANCEL</Button>
        </Box>
      }

      {
        !testForm && dataList.length > 0 && !loading && dataList.map((d) => {
          return <Box sx={{cursor:'pointer'}}onClick={() => navigate(`/section/${d.admTestPkId}`)}><TestCard data={d} /></Box> 
        })
      }
    </>
  );
}

export default TestForm;
