export interface LoginFormProps {
  tenantName?:string,
  username?:string,
  adminId?:string,
  password?:string
}

export  interface LoginTypeProps  {
    type: "admin" | "user",
}