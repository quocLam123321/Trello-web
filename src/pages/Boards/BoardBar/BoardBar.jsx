import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import DashboardIcon from '@mui/icons-material/Dashboard'
import VpnLockIcon from '@mui/icons-material/VpnLock'
import AddToDriveIcon from '@mui/icons-material/AddToDrive'
import BoltIcon from '@mui/icons-material/Bolt'
import FilterListIcon from '@mui/icons-material/FilterList'
import Avatar from '@mui/material/Avatar'
import AvatarGroup from '@mui/material/AvatarGroup'
import Tooltip from '@mui/material/Tooltip'
import Button from '@mui/material/Button'
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt'
import { capitalizeFirstLetter } from '~/utils/formatters'


const menuStyle = {
  color: 'primary.main',
  bgcolor: (theme) => theme.palette.mode === 'dark' ? '#2c3e50' : 'white',
  border: 'none',
  px: '5px',
  borderRadius: '5px',
  '& .MuiSvgIcon-root': {
    color: 'primary.main'
  },
  '&:hover': {
    bgcolor: (theme) => theme.palette.mode === 'dark' ? '#222f3e' : 'primary.50'
  }
}

function BoardBar({ board }) {
  return (
    <Box px={2} sx={{
      width: '100%',
      height: (theme) => theme.trelloCustom.boardBarHeight,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 2,
      overflowX: 'auto',
      bgcolor: (theme) => theme.palette.mode === 'dark' ? '#2c3e50' : 'white'
    }}>
      <Box sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2
      }}>
        <Tooltip title={board?.description}>
          <Chip
            sx={menuStyle}
            icon={<DashboardIcon />}
            label={board?.title}
            clickable
          />
        </Tooltip>
        <Chip
          sx={menuStyle}
          icon={<VpnLockIcon />}
          label={capitalizeFirstLetter(board?.type)}
          clickable
        />
        <Chip
          sx={menuStyle}
          icon={<AddToDriveIcon />}
          label="Add To Google Drive"
          clickable
        />
        <Chip
          sx={menuStyle}
          icon={<BoltIcon />}
          label="Automation"
          clickable
        />
        <Chip
          sx={menuStyle}
          icon={<FilterListIcon />}
          label="Filters"
          clickable
        />
      </Box>

      <Box sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2
      }}>
        <Button startIcon={<PersonAddAltIcon />} variant="outlined">Invite</Button>
        <AvatarGroup max={7} sx={{ '.MuiAvatar-root': { width: 30, height: 30, fontSize: '14px', color: 'white', cursor: 'pointer', '&:first-of-type': { bgcolor: '#a4b0be' } }, gap: '3px' }}>
          <Tooltip title="User 1">
            <Avatar alt="Sharp" src="https://media.tenor.com/K6W3dKkpf9MAAAAj/goma-cat-sleepy-goma-sleep.gif" />
          </Tooltip>
          <Tooltip title="User 2">
            <Avatar alt="Sharp" src="https://media.tenor.com/QWAo2echlVEAAAAC/cute.gif" />
          </Tooltip>
          <Tooltip title="User 3">
            <Avatar alt="Sharp" src="https://media.tenor.com/wrsJCzHSPzQAAAAM/100.gif" />
          </Tooltip>
          <Tooltip title="User 4">
            <Avatar alt="Sharp" src="https://media.tenor.com/R0YRjCreZnYAAAAM/100.gif" />
          </Tooltip>
          <Tooltip title="User 5">
            <Avatar alt="Sharp" src="https://i.pinimg.com/originals/08/4e/12/084e12b072fc0d44c2980579382df426.gif" />
          </Tooltip>
          <Tooltip title="User 6">
            <Avatar alt="Sharp" src="https://i.pinimg.com/originals/d9/3c/ba/d93cba1314e6349fc5edbd54d2c9f708.gif" />
          </Tooltip>
          <Tooltip title="User 7">
            <Avatar alt="Sharp" src="https://media.tenor.com/bf_mVk_EEYwAAAAM/bbbb.gif" />
          </Tooltip>
          <Tooltip title="User 8">
            <Avatar alt="Sharp" src="https://i.pinimg.com/originals/3c/e8/84/3ce884bb29ad1909a2c253354497420f.gif" />
          </Tooltip>
          <Tooltip title="User 9">
            <Avatar alt="Sharp" src="https://i.pinimg.com/originals/c8/8a/c7/c88ac78ed012b6b98b634297c58c8c8f.gif" />
          </Tooltip>
          <Tooltip title="User 10">
            <Avatar alt="Sharp" src="https://i.pinimg.com/originals/ba/ec/82/baec8277777de78c91789db4a7684cbe.gif" />
          </Tooltip>
        </AvatarGroup>
      </Box>
    </Box>
  )
}

export default BoardBar