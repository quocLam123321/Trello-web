
import axios from 'axios'
import { API_ENDPOINT } from '~/utils/constant'

export const fetchBoarDetailsAPI = async (boardId) => {
  const response = await axios.get(`${API_ENDPOINT}/v1/boards/${boardId}`)
  return response.data
}
