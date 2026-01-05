import {
  Stack,
  TextField,
  MenuItem,
  IconButton,
  InputAdornment,
  Button
} from '@mui/material'
import ClearIcon from '@mui/icons-material/Clear'

export default function EmployeeFilters({ filters, setFilters }) {
  const clearField = (key) => {
    setFilters({ ...filters, [key]: '' })
  }

  const clearAll = () => {
    setFilters({ search: '', gender: '', status: '' })
  }

  return (
    <Stack direction="row" spacing={2} alignItems="center">
      <TextField
        label="Search"
        size="small"
        sx={{ width: 220 }}
        value={filters.search}
        onChange={e =>
          setFilters({ ...filters, search: e.target.value })
        }
        InputProps={{
          endAdornment: filters.search && (
            <InputAdornment position="end">
              <IconButton size="small" onClick={() => clearField('search')}>
                <ClearIcon fontSize="small" />
              </IconButton>
            </InputAdornment>
          )
        }}
      />

      <TextField
        select
        label="Gender"
        size="small"
        sx={{ width: 160 }}
        value={filters.gender}
        onChange={e =>
          setFilters({ ...filters, gender: e.target.value })
        }
        InputProps={{
          endAdornment: filters.gender && (
            <InputAdornment position="end">
              <IconButton size="small" onClick={() => clearField('gender')}>
                <ClearIcon fontSize="small" />
              </IconButton>
            </InputAdornment>
          )
        }}
      >
        <MenuItem value="Male">Male</MenuItem>
        <MenuItem value="Female">Female</MenuItem>
      </TextField>

      <TextField
        select
        label="Status"
        size="small"
        sx={{ width: 160 }}
        value={filters.status}
        onChange={e =>
          setFilters({ ...filters, status: e.target.value })
        }
        InputProps={{
          endAdornment: filters.status && (
            <InputAdornment position="end">
              <IconButton size="small" onClick={() => clearField('status')}>
                <ClearIcon fontSize="small" />
              </IconButton>
            </InputAdornment>
          )
        }}
      >
        <MenuItem value="active">Active</MenuItem>
        <MenuItem value="inactive">Inactive</MenuItem>
      </TextField>

      <Button
        size="small"
        variant="outlined"
        onClick={clearAll}
      >
        Clear All
      </Button>
    </Stack>
  )
}
