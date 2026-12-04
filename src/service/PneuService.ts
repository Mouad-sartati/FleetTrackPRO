const API_URL ="http://localhost:3000/api/v1/missions"

function getHeaders() {
    const token = localStorage.getItem("token");

    return {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` })
    };
}
async function handleResponse(response: Response) {
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Request failed");
    }

    return result;
}
export const getAllPneus =async()=>{
const response = await fetch(API_URL,{
    method:"GET",
    headers:getHeaders()

})  
return handleResponse(response);
}