const base_url=process.env.NEXT_PUBLIC_BASE_URL

export const API_ENDPOINTS={
    GOOGLE_AUTH:`${base_url}/api/auth/googleAuth`,
    GET_CURRENT_USER:`${base_url}/api/user/currentUser`,
    LOGOUT_USER:`${base_url}/api/auth/logout`,

    RESUME_ANALYSIS:`${base_url}/api/resume/analyze`,
    CREATE_INTERVIEW:`${base_url}/api/resume/generate-questions`,

    SUBMIT_INTERVIEW:`${base_url}/api/resume/submit-answer`,
    FINISH_INTERVIEW:`${base_url}/api/resume/finish-interview`,

    GET_ALL_INTERVIEWS:`${base_url}/api/resume/get-interview`,
    GET_PARTICULAR_INTERVIEW:`${base_url}/api/resume/getSpecific-interview`,

    CREATE_PAYMENT_ORDER:`${base_url}/api/payment/createOrder`,
    VERIFY_PAYMENT:`${base_url}/api/payment/verify`
}