export class ApiResponse {
    constructor(statusCode,data,message='Successful',success=true){
       this.statusCode =statusCode ;
       this.data =data ;
       this.message =message ;
       this.success =success
    }
}