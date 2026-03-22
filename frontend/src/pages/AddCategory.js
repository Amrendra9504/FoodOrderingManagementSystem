import React, {useState} from 'react'
import AdminLayout from '../components/AdminLayout'
import {toast, ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const AddCategory = () => {
    const [categoryName, setcategoryName] = useState('');
    const handleSubmit = async (e) => {
        e.preventDefault()
        try{
            const response = await fetch('http://localhost:8000/api/add-category/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({category_name : categoryName})
            })

            const data = await response.json();
            if(response.status === 201){
                toast.success(data.message);            
            }else{
                toast.error("Something went wrong");
            }
        }catch(error){
            console.error(error);
            toast.error("Error connecting to server");
        }
    }
  return (
    <AdminLayout>
        <ToastContainer autoClose={2000} position='top-right' />
    <div className='row'>
        <div className='col-md-8'>
            <div className='p-4 shadow-sm rounded'>
                <h4 className='mb-4'><i className='fas fa-plus-circle text-primary me-2'></i> Add Category</h4>
                    <form onClick={handleSubmit}>
                        <div className='mb-3'>
                            <label htmlFor='categoryname' className='form-label'>Ctegory Name</label>
                            <input type='text' className='form-control' id='categoryname' placeholder='Enter Ctegory Name' value={categoryName} onChange={(e) => setcategoryName(e.target.value)} />
                        </div>
                        <button type='submit' className='btn btn-primary mt-2'><i className='fas fa-plus me-2'></i>Add Category</button>
                    </form>
            </div>
        </div>
        <div className='col-md-4 d-flex justify-content-center'>
            <i className='fas fa-utensils' style={{fontSize:'180px', color:'#e5e5e5'}}></i>
        </div>
    </div>
    </AdminLayout>
  )
}

export default AddCategory