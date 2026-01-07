/* eslint-disable no-console */
import { useEffect, useState } from 'react'
import Container from '@mui/material/Container'
import AppBar from '~/components/AppBar/AppBar'
import BoardBar from './BoardBar/BoardBar'
import BoardContent from './BoardContent/BoardContent'
import { mockData } from '~/apis/mock-data'
import Box from '@mui/material/Box'
import {
  createNewCardAPI,
  createNewColumnAPI,
  deleteColumnDetailsAPI,
  fetchBoarDetailsAPI,
  moveCardToDifferentColumnAPI,
  updateBoardDetailsAPI,
  updateColumnDetailsAPI
} from '~/apis'
import { cloneDeep, isEmpty } from 'lodash'
import { generatePlaceholderCard } from '~/utils/formatters'
import { mapOrder } from '~/utils/sort'
import { CircularProgress, Typography } from '@mui/material'
import { toast } from 'react-toastify'

function Board() {
  const [board, setBoard] = useState(null)

  useEffect(() => {
    //call api
    const boardId = '6948b9f414db435d9f884c37'
    fetchBoarDetailsAPI(boardId)
      .then(board => {
        // sort luôn ở đây
        board.columns = mapOrder(board.columns, board.columnOrderIds, '_id')

        // xử lý vấn đề placeholderCard
        board.columns.forEach(column => {
          if (isEmpty(column.cards)) {
            column.cards = [generatePlaceholderCard(column)]
            column.cardOrderIds = [generatePlaceholderCard(column)._id]
          } else {
            // sort card
            column.cards = mapOrder(column.cards, column.cardOrderIds, '_id')
          }
        })
        console.log('board : ', board)
        setBoard(board)
      })
  }, [])

  // call api tạo mới column
  const createNewColumn = async (newColumnData) => {
    const createdColumn = await createNewColumnAPI({
      ...newColumnData,
      boardId: board._id
    })
    // console.log('createdColumn : ', createdColumn)

    createdColumn.cards = [generatePlaceholderCard(createdColumn)]
    createdColumn.cardOrderIds = [generatePlaceholderCard(createdColumn)._id]

    // update state board
    const newBoard = cloneDeep(board)
    newBoard.columns.push(createdColumn)
    newBoard.columnOrderIds.push(createdColumn._id)
    setBoard(newBoard)
  }

  // call api tạo mới card
  const createNewCard = async (newCardData) => {
    const createdCard = await createNewCardAPI({
      ...newCardData,
      boardId: board._id
    })
    console.log('createdCard : ', createdCard)

    // update state board
    const newBoard = cloneDeep(board)
    const columnToUpdate = newBoard.columns.find(column => column._id === createdCard.columnId)
    if (columnToUpdate) {
      if (columnToUpdate.cards.some(card => card.FE_placeholderCard)) {
        // nếu cái column đó chưa có card nào (có 1 cái placeholderCard) thì ta sẽ gán lại data là mảng có 1 phần tử luôn
        columnToUpdate.cards = [createdCard]
        columnToUpdate.cardOrderIds = [createdCard._id]
      } else {
        // ngược lại nếu column đã có data thì ta mới push card mới vào
        columnToUpdate.cards.push(createdCard)
        columnToUpdate.cardOrderIds.push(createdCard._id)
      }
    }
    console.log('🚀 ~ createNewCard ~ columnToUpdate:', columnToUpdate)
    setBoard(newBoard)
  }

  // xử lý kéo thả columns
  const moveColumns = async (dndOrderedColumns) => {
    const dndOrderedColumnsIds = dndOrderedColumns.map(column => column._id)
    // update state board
    const newBoard = cloneDeep(board)
    newBoard.columns = dndOrderedColumns
    newBoard.columnOrderIds = dndOrderedColumnsIds
    setBoard(newBoard)

    // call api
    await updateBoardDetailsAPI(board._id, { columnOrderIds: dndOrderedColumnsIds })
  }

  // xử lý kéo thả card trong cùng 1 column ta chỉ cần update cardOrderIds của column đó
  const moveCardInTheSameColumn = async (dndOrderedCards, dndOrderedCardsIds, columnId) => {
    // update state board
    const newBoard = cloneDeep(board)
    const columnToUpdate = newBoard.columns.find(column => column._id === columnId)
    if (columnToUpdate) {
      columnToUpdate.cards = dndOrderedCards
      columnToUpdate.cardOrderIds = dndOrderedCardsIds
    }
    setBoard(newBoard)
    // call api
    updateColumnDetailsAPI(columnId, { cardOrderIds: dndOrderedCardsIds })
  }

  /**
   * Khi di chuyển card sang column khác
   * B1: update cardOrderIds của column ban đầu => xóa cardId của cái card vừa kéo đi
   * B2: update cardOrderIds của column đích => thêm cardId của cái card vừa kéo đến vào column đích
   * B3: update lại columnId của cái card vừa kéo đó thành column đích
   */
  const moveCardToDifferentColumn = async (currentCardId, oldColumnId, newColumnId, dndOrderedColumns) => {
    console.log('🚀 ~ moveCardToDifferentColumn ~ dndOrderedColumns:', dndOrderedColumns)
    // update state board
    const dndOrderedColumnsIds = dndOrderedColumns.map(column => column._id)
    const newBoard = cloneDeep(board)
    newBoard.columns = dndOrderedColumns
    newBoard.columnOrderIds = dndOrderedColumnsIds
    setBoard(newBoard)

    // call api
    let oldCardOrderIds = dndOrderedColumns.find(column => column._id === oldColumnId)?.cardOrderIds
    if (oldCardOrderIds[0].includes('placeholder-card')) {
      oldCardOrderIds = []
    }
    moveCardToDifferentColumnAPI({
      currentCardId,
      oldColumnId,
      oldCardOrderIds,
      newColumnId,
      newCardOrderIds: dndOrderedColumns.find(column => column._id === newColumnId)?.cardOrderIds
    })
  }

  // api xóa column và card bên trong
  const deleteColumnDetails = async (columnId) => {
    console.log('🚀 ~ deleteColumnDetails ~ columnId:', columnId)
    // update state board
    const newBoard = cloneDeep(board)
    newBoard.columns = newBoard.columns.filter(column => column._id !== columnId)
    newBoard.columnOrderIds = newBoard.columnOrderIds.filter(column_Id => column_Id !== columnId)
    setBoard(newBoard)
    // call api
    await deleteColumnDetailsAPI(columnId).then(res => {
      toast.success(res?.deleteResult, { position: 'bottom-right' })
      console.log('🚀 ~ deleteColumnDetails ~ res:', res)
    })
  }

  if (!board) {
    return (
      <Box sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        width: '100vw',
        height: '100vh'
      }}>
        <CircularProgress />
        <Typography>Loading board ...</Typography>
      </Box>
    )
  }

  return (
    <Container disableGutters maxWidth={false} sx={{ height: '100vh' }}>
      <AppBar />
      <BoardBar board={board} />
      <BoardContent

        board={board}
        createNewColumn={createNewColumn}
        createNewCard={createNewCard}
        moveColumns={moveColumns}
        moveCardInTheSameColumn={moveCardInTheSameColumn}
        moveCardToDifferentColumn={moveCardToDifferentColumn}
        deleteColumnDetails={deleteColumnDetails}

      />
    </Container>
  )
}

export default Board