import * as React from 'react';
import Button from '@mui/joy/Button';
import FormControl from '@mui/joy/FormControl';
import FormLabel from '@mui/joy/FormLabel';
import Input from '@mui/joy/Input';
import Modal from '@mui/joy/Modal';
import ModalDialog from '@mui/joy/ModalDialog';
import DialogTitle from '@mui/joy/DialogTitle';
import DialogContent from '@mui/joy/DialogContent';
import Stack from '@mui/joy/Stack';
import { useContext } from 'react';
import { MyAuthContext } from '../Context/AuthContext';
import { useNavigate } from 'react-router';
import { useState } from 'react';

export const AccessKeyModal=({open,onClose, onSuccess})=>{
  const navigate = useNavigate()
  const [key, setKey] = useState("");
  const {verifyKey}=useContext(MyAuthContext)


const handleSubmit=async(event)=>{
  event.preventDefault()
  const result = await verifyKey(key)
  console.log(result);
  
  if(result){
    onClose()
    onSuccess()
  }else{
    alert("Hibás kulcs")
  }
}


  return (
    <React.Fragment>
      
      <Modal open={open} onClose={onClose}>
        <ModalDialog>
          <DialogTitle>Titkos kulcs szükséges</DialogTitle>
          <DialogContent>Add meg a kulcsot a folytatáshoz!</DialogContent>
          <form onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <FormControl>
                <FormLabel>Kulcs</FormLabel>
                <Input autoFocus required  type='password' value={key} onChange={(e)=>setKey(e.target.value)}/>
              </FormControl>
              <Button type="submit">Submit</Button>
            </Stack>
          </form>
        </ModalDialog>
      </Modal>
    </React.Fragment>
  );
}
