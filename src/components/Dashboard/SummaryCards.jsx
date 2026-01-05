import { Card, CardContent, Typography, Stack } from '@mui/material'

export default function SummaryCards({ employees }) {
  const total = employees.length
  const active = employees.filter(e => e.active).length
  const inactive = total - active

  return (
    <Stack direction="row" spacing={2}>
      <Card sx={{ flex: 1 }}>
        <CardContent>
          <Typography>Total</Typography>
          <Typography variant="h4">{total}</Typography>
        </CardContent>
      </Card>

      <Card sx={{ flex: 1 }}>
        <CardContent>
          <Typography>Active</Typography>
          <Typography variant="h4">{active}</Typography>
        </CardContent>
      </Card>

      <Card sx={{ flex: 1 }}>
        <CardContent>
          <Typography>Inactive</Typography>
          <Typography variant="h4">{inactive}</Typography>
        </CardContent>
      </Card>
    </Stack>
  )
}
