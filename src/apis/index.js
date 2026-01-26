
import axios from 'axios'
import { API_ENDPOINT } from '~/utils/constant'

// Boards
// đã đưa vào redux
// export const fetchBoarDetailsAPI = async (boardId) => {
//   const response = await axios.get(`${API_ENDPOINT}/v1/boards/${boardId}`)
//   return response.data
// }

export const updateBoardDetailsAPI = async (boardId, updateBoard) => {
  const response = await axios.put(`${API_ENDPOINT}/v1/boards/${boardId}`, updateBoard)
  return response.data
}

export const moveCardToDifferentColumnAPI = async (updateData) => {
  const response = await axios.put(`${API_ENDPOINT}/v1/boards/supports/moving_card`, updateData)
  return response.data
}

// Columns
export const createNewColumnAPI = async (newColumnData) => {
  const response = await axios.post(`${API_ENDPOINT}/v1/columns`, newColumnData)
  return response.data
}

export const updateColumnDetailsAPI = async (columnId, updateColumn) => {
  const response = await axios.put(`${API_ENDPOINT}/v1/columns/${columnId}`, updateColumn)
  return response.data
}

export const deleteColumnDetailsAPI = async (columnId) => {
  const response = await axios.delete(`${API_ENDPOINT}/v1/columns/${columnId}`)
  return response.data
}

// Cards
export const createNewCardAPI = async (newCardData) => {
  const response = await axios.post(`${API_ENDPOINT}/v1/cards`, newCardData)
  return response.data
}
