import { Button, Stack, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import EmployeeTable from '../components/Dashboard/EmployeeTable'
import EmployeeForm from '../components/Dashboard/EmployeeForm'
import SummaryCards from '../components/Dashboard/SummaryCards'
import EmployeeFilters from '../components/Dashboard/EmployeeFilters'
import { getEmployees } from '../services/employeeService'

export default function Dashboard() {
  const [open, setOpen] = useState(false)
  const [editData, setEditData] = useState(null)
  const [employees, setEmployees] = useState([])
  const [filters, setFilters] = useState({
    search: '',
    gender: '',
    status: ''
  })

  useEffect(() => {
    setEmployees(getEmployees())
  }, [])

  return (
    <Stack p={3} spacing={3}>
      <Typography variant="h5">Employee Dashboard</Typography>

      <SummaryCards employees={employees} />

      <EmployeeFilters filters={filters} setFilters={setFilters} />

      <Button
        variant="contained"
        onClick={() => {
          setEditData(null)
          setOpen(true)
        }}
      >
        Add Employee
      </Button>

      <EmployeeTable
        data={employees}
        setData={setEmployees}
        filters={filters}
        onEdit={(emp) => {
          setEditData(emp)
          setOpen(true)
        }}
      />

      <EmployeeForm
        open={open}
        setOpen={setOpen}
        editData={editData}
        employees={employees}
        setEmployees={setEmployees}
      />
    </Stack>
  )
}
