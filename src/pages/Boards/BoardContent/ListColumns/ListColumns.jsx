import Box from '@mui/material/Box'
import Column from './Column/Column'
import Button from '@mui/material/Button'
import NoteAddIcon from '@mui/icons-material/NoteAdd'

import { SortableContext, horizontalListSortingStrategy } from '@dnd-kit/sortable'

function ListColumns({ columns }) {
  return (
  // Lưu ý: SortableContext yêu cầu items là array gồm các string id (['id-1', 'id-2']), không phải array gồm object ({id: 'id-1'})
  // nếu không sẽ không có animation, dù kéo thả vẫn hoạt động được

    <SortableContext items={columns?.map(column_Id => column_Id._id)} strategy={horizontalListSortingStrategy}>
      <Box sx={{
        bgcolor: 'inherit',
        width: '100%',
        height: '100%',
        display: 'flex',
        overflowX: 'auto',
        overflowY: 'hidden'
      }}>
        {columns?.map(column => <Column key={column._id} column={column} />)}
        {/* Box Add new Column */}
        <Box sx={{
          minWidth: '200px',
          maxWidth: '200px',
          mx: 2,
          borderRadius: '6px',
          height: 'fit-content',
          bgcolor: '#ffffff3d'
        }}>
          <Button
            startIcon={<NoteAddIcon />}
            sx={{
              width: '100%',
              justifyContent: 'flex-start',
              pl: 2.5,
              py: 1
            }}> Add new column</Button>
        </Box>
      </Box>
    </SortableContext>
  )
}

export default ListColumns