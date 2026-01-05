import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, Stack, MenuItem, Switch
} from '@mui/material'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { saveEmployees } from '../../services/employeeService'
import { useEffect, useState } from 'react'

const states = [
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Lakshadweep",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal"
];

export default function EmployeeForm({
  open,
  setOpen,
  editData,
  employees,
  setEmployees
}) {

  const [preview, setPreview] = useState('')

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: editData || {
      name: '',
      gender: '',
      dob: '',
      state: '',
      active: true,
      image: ''
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .min(3, 'Too short')
        .max(50, 'Too long')
        .matches(/^[a-zA-Z ]+$/, 'Only letters allowed')
        .required('Required'),

      gender: Yup.string().required('Required'),

      dob: Yup.date()
        .max(new Date(), 'DOB cannot be in future')
        .required('Required'),

      state: Yup.string().required('Required')
    }),
    onSubmit: values => {
      const payload = editData
        ? values
        : { ...values, id: Date.now().toString() }

      const updated = editData
        ? employees.map(e => e.id === payload.id ? payload : e)
        : [...employees, payload]

      setEmployees(updated)
      saveEmployees(updated)
      setOpen(false)
      formik.resetForm();
      setPreview('');
    }
  })

  const handleImage = (e) => {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      formik.setFieldValue('image', reader.result)
      setPreview(reader.result)
    }
    reader.readAsDataURL(file)
  }

  useEffect(() => {
    if (editData?.image) {
      setPreview(editData.image)
    } else {
      setPreview('')
    }
  }, [editData])

  return (
    <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
      <DialogTitle>{editData ? 'Edit' : 'Add'} Employee</DialogTitle>

      <form onSubmit={formik.handleSubmit}>
        <DialogContent>
          <Stack spacing={2}>

            <TextField
              label="Full Name"
              {...formik.getFieldProps('name')}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
            />

            <TextField
              select
              label="Gender"
              {...formik.getFieldProps('gender')}
              error={formik.touched.gender && Boolean(formik.errors.gender)}
              helperText={formik.touched.gender && formik.errors.gender}
            >
              <MenuItem value="Male">Male</MenuItem>
              <MenuItem value="Female">Female</MenuItem>
            </TextField>

            <TextField
              label="Date of Birth"
              type="date"
              InputLabelProps={{ shrink: true }}
              inputProps={{ max: new Date().toISOString().split('T')[0] }}
              {...formik.getFieldProps('dob')}
              error={formik.touched.dob && Boolean(formik.errors.dob)}
              helperText={formik.touched.dob && formik.errors.dob}
            />


            <TextField
              select
              label="State"
              {...formik.getFieldProps('state')}
              error={formik.touched.state && Boolean(formik.errors.state)}
              helperText={formik.touched.state && formik.errors.state}
            >
              {states.map(s => (
                <MenuItem key={s} value={s}>{s}</MenuItem>
              ))}
            </TextField>

            <input type="file" accept="image/*" onChange={handleImage} />

            {preview && (
              <img
                src={preview}
                alt="preview"
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 8,
                  objectFit: 'cover'
                }}
              />
            )}


            <Stack direction="row" alignItems="center">
              Active
              <Switch
                checked={formik.values.active}
                onChange={() =>
                  formik.setFieldValue('active', !formik.values.active)
                }
              />
            </Stack>

          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button type="submit" variant="contained">Save</Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}
