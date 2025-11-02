import axios from "axios"

export const fetchPersonApiCall = async ({ page, search = "" }) => {
    const { data } = await axios.get("https://swapi.dev/api/people/", { params: { page, ...(search ? { search: search } : {}) }});
    return data;
}