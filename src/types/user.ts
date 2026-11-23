
export interface User {
    _id: string;
    firstname: string;
    lastname: string;
    email: string;
    role: string;
    status: string;
}

export interface UserFormData {
    firstname: string;
    lastname: string;
    email: string;
    password: string;
    role: string;
    status: string;
}
