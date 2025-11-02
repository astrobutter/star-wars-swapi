import axios from "axios"

export const fetchHomeWorldDetailsApiCall = async (path) => {
    const { data } = await axios.get(path);
    return data;
}