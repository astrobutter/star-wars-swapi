import axios from "axios"

export const fetchPersonbyIdApiCall = async (id) => {
    const { data } = await axios.get(`https://swapi.dev/api/people/${id}/`);
    return data;
}