import {
  Table, TableBody, TableCell, TableHead, TableRow,
  IconButton, Switch, Avatar, Button
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import PrintIcon from '@mui/icons-material/Print'
import { saveEmployees } from '../../services/employeeService'
import { useState } from 'react'
import ConfirmDeleteDialog from './ConfirmDeleteDialog'
import { Box, Typography } from '@mui/material'
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline'


export default function EmployeeTable({ data, setData, filters, onEdit }) {

  const [deleteId, setDeleteId] = useState(null)

  const handleDeleteClick = (id) => {
    setDeleteId(id)
  }

  const handleConfirmDelete = () => {
    const updated = data.filter(e => e.id !== deleteId)
    setData(updated)
    saveEmployees(updated)
    setDeleteId(null)
  }


  const toggleStatus = (id) => {
    const updated = data.map(e =>
      e.id === id ? { ...e, active: !e.active } : e
    )
    setData(updated)
    saveEmployees(updated)
  }

  const filtered = data.filter(e => {
    const matchName = e.name.toLowerCase().includes(filters.search.toLowerCase())
    const matchGender = filters.gender ? e.gender === filters.gender : true
    const matchStatus =
      filters.status === ''
        ? true
        : filters.status === 'active'
          ? e.active
          : !e.active

    return matchName && matchGender && matchStatus
  })
  const isEmpty = data.length === 0
  const isFilteredEmpty = data.length > 0 && filtered.length === 0
  return (
    <>
      <Button startIcon={<PrintIcon />} onClick={() => window.print()}>
        Print
      </Button>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Profile</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Gender</TableCell>
            <TableCell>DOB</TableCell>
            <TableCell>State</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {filtered.map(emp => (
            <TableRow key={emp.id}>
              <TableCell>{emp.id}</TableCell>
              <TableCell><Avatar src={emp.image} /></TableCell>
              <TableCell>{emp.name}</TableCell>
              <TableCell>{emp.gender}</TableCell>
              <TableCell>{emp.dob}</TableCell>
              <TableCell>{emp.state}</TableCell>
              <TableCell>
                <Switch
                  checked={emp.active}
                  onChange={() => toggleStatus(emp.id)}
                />
              </TableCell>
              <TableCell>
                <IconButton onClick={() => onEdit(emp)}>
                  <EditIcon />
                </IconButton>
                <IconButton onClick={() => handleDeleteClick(emp.id)}>
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>

      </Table>
      {(isEmpty || isFilteredEmpty) && (
        <Box
          py={6}
          textAlign="center"
          color="text.secondary"
        >
          <PeopleOutlineIcon sx={{ fontSize: 48, mb: 1 }} />

          <Typography variant="h6">
            {isEmpty
              ? 'No employees added yet'
              : 'No results found'}
          </Typography>

          <Typography variant="body2">
            {isEmpty
              ? 'Start by adding your first employee'
              : 'Try adjusting your search or filters'}
          </Typography>
        </Box>
      )}

      <ConfirmDeleteDialog
        open={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        onConfirm={handleConfirmDelete}
      />

    </>
  )
}
